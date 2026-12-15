/**
 * Screen Wake Lock controller for keeping mobile screens awake while
 * browser speech synthesis plays hands-free. Gracefully no-ops when the
 * Wake Lock API is unavailable or rejected.
 */

export function createWakeLockController(onStateChange = null) {
  let sentinel = null;
  let wanted = false;
  let destroyed = false;

  const notify = (active) => {
    if (typeof onStateChange === "function") {
      onStateChange(Boolean(active));
    }
  };

  const requestLock = async () => {
    if (destroyed || !wanted) return false;
    if (typeof navigator === "undefined" || !navigator.wakeLock?.request) {
      notify(false);
      return false;
    }
    if (typeof document !== "undefined" && document.visibilityState !== "visible") {
      return false;
    }
    if (sentinel && !sentinel.released) {
      notify(true);
      return true;
    }

    try {
      const lock = await navigator.wakeLock.request("screen");
      if (destroyed || !wanted) {
        try {
          await lock.release();
        } catch {
          // ignore
        }
        notify(false);
        return false;
      }
      sentinel = lock;
      sentinel.addEventListener?.("release", () => {
        if (sentinel === lock) {
          sentinel = null;
        }
        notify(false);
      });
      notify(true);
      return true;
    } catch {
      notify(false);
      return false;
    }
  };

  const handleVisibilityChange = () => {
    if (destroyed || !wanted) return;
    if (document.visibilityState === "visible") {
      requestLock();
    }
  };

  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", handleVisibilityChange);
  }

  return {
    acquire() {
      wanted = true;
      return requestLock();
    },
    async release() {
      wanted = false;
      const current = sentinel;
      sentinel = null;
      notify(false);
      if (current && !current.released) {
        try {
          await current.release();
        } catch {
          // ignore
        }
      }
    },
    destroy() {
      destroyed = true;
      wanted = false;
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      }
      const current = sentinel;
      sentinel = null;
      if (current && !current.released) {
        try {
          current.release().catch(() => {});
        } catch {
          // ignore
        }
      }
    },
  };
}
