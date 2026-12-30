// Utiliti PWA: Pendaftaran Service Worker, Background Sync, Periodic Background Sync & Push Notification

interface SyncManagerLike {
  register: (tag: string) => Promise<void>;
}

interface PeriodicSyncManagerLike {
  register: (tag: string, options?: { minInterval?: number }) => Promise<void>;
  getTags: () => Promise<string[]>;
}

interface ExtendedServiceWorkerRegistration extends ServiceWorkerRegistration {
  sync?: SyncManagerLike;
  periodicSync?: PeriodicSyncManagerLike;
}

let swRegistrationPromise: Promise<ExtendedServiceWorkerRegistration | null> | null = null;

export function registerServiceWorker(): Promise<ExtendedServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return Promise.resolve(null);
  }

  if (!swRegistrationPromise) {
    swRegistrationPromise = navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then(async (reg) => {
        const extReg = reg as ExtendedServiceWorkerRegistration;
        // Daftar Periodic Background Sync secara senyap jika disokong pelayar
        await registerPeriodicSync(extReg);
        return extReg;
      })
      .catch(() => null);
  }

  return swRegistrationPromise;
}

export async function registerBackgroundSync(tag = 'sym-husky-sync-records'): Promise<boolean> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return false;
  try {
    const reg = (await navigator.serviceWorker.ready) as ExtendedServiceWorkerRegistration;
    if (reg.sync && typeof reg.sync.register === 'function') {
      await reg.sync.register(tag);
      return true;
    }
  } catch {
    // Background Sync mungkin tidak disokong pada semua pelayar
  }
  return false;
}

export async function registerPeriodicSync(
  existingReg?: ExtendedServiceWorkerRegistration | null,
  tag = 'sym-husky-periodic-check'
): Promise<boolean> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return false;
  try {
    const reg =
      existingReg || ((await navigator.serviceWorker.ready) as ExtendedServiceWorkerRegistration);
    if (!reg.periodicSync || typeof reg.periodicSync.register !== 'function') {
      return false;
    }

    if ('permissions' in navigator) {
      const status = await navigator.permissions.query({
        name: 'periodic-background-sync' as PermissionName,
      });
      if (status.state !== 'granted') return false;
    }

    // Sekali setiap 24 jam (86400000 ms)
    await reg.periodicSync.register(tag, { minInterval: 24 * 60 * 60 * 1000 });
    return true;
  } catch {
    return false;
  }
}

export async function enableServiceNotifications(): Promise<{
  granted: boolean;
  message: string;
}> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return {
      granted: false,
      message: 'Pelayar ini tidak menyokong Web Push / Notifikasi.',
    };
  }

  try {
    const permission =
      Notification.permission === 'granted'
        ? 'granted'
        : await Notification.requestPermission();

    if (permission !== 'granted') {
      return {
        granted: false,
        message: 'Kebenaran notifikasi ditolak. Anda boleh benarkannya melalui tetapan pelayar.',
      };
    }

    // Cuba daftar Periodic Background Sync dan paparkan notifikasi pengesahan melalui Service Worker
    const reg = (await navigator.serviceWorker?.ready) as
      | ExtendedServiceWorkerRegistration
      | undefined;
    if (reg) {
      await registerPeriodicSync(reg);
      if (typeof reg.showNotification === 'function') {
        await reg.showNotification('SYM Husky Care App', {
          body: 'Peringatan servis berkala & penyegerakan latar belakang (Background Sync) telah diaktifkan.',
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: 'sym-husky-notification-enabled',
          data: { url: '/?tab=jadual' },
        });
      }
    }

    return {
      granted: true,
      message: 'Notifikasi Peringatan Servis & Background Sync berjaya diaktifkan.',
    };
  } catch {
    return {
      granted: false,
      message: 'Gagal mengaktifkan notifikasi pada peranti ini.',
    };
  }
}
