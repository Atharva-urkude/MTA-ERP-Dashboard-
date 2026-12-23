/* ==========================================================================
   MTA ERP — Persistent Image Media Store (IndexedDB + Canvas Compression)
   Permanently saves Profile Photos, Background Photos, and Brand Logo per user
   so images stay fixed across reloads, logouts, and large phone uploads.
   ========================================================================== */
(function (global) {
  "use strict";

  var DB_NAME = "mta_erp_media_v1";
  var STORE_NAME = "images";
  var dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve) {
      if (!global.indexedDB) {
        resolve(null);
        return;
      }
      try {
        var req = global.indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = function (e) {
          var db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = function (e) { resolve(e.target.result); };
        req.onerror = function () { resolve(null); };
      } catch (err) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  function compressImageFile(file, opts) {
    var maxW = (opts && opts.maxWidth) || 1200;
    var quality = (opts && opts.quality) || 0.84;
    var preferPng = Boolean(opts && opts.preserveAlpha && file.type === "image/png");

    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error("Read failed")); };
      reader.onload = function (ev) {
        var rawUrl = ev.target.result;
        var img = new Image();
        img.onerror = function () { reject(new Error("Invalid image")); };
        img.onload = function () {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          if (!w || !h) { resolve(rawUrl); return; }

          var scale = w > maxW ? (maxW / w) : 1;
          var tw = Math.max(1, Math.round(w * scale));
          var th = Math.max(1, Math.round(h * scale));

          var canvas = document.createElement("canvas");
          canvas.width = tw;
          canvas.height = th;
          var ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, tw, th);

          var mime = preferPng ? "image/png" : "image/jpeg";
          try {
            resolve(canvas.toDataURL(mime, preferPng ? undefined : quality));
          } catch (err) {
            resolve(rawUrl);
          }
        };
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function save(key, dataUrl) {
    try { localStorage.setItem(key, dataUrl); } catch (err) { /* large image stored in IndexedDB */ }
    return openDb().then(function (db) {
      if (!db) return dataUrl;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(STORE_NAME, "readwrite");
          tx.objectStore(STORE_NAME).put(dataUrl, key);
          tx.oncomplete = function () { resolve(dataUrl); };
          tx.onerror = function () { resolve(dataUrl); };
        } catch (err) {
          resolve(dataUrl);
        }
      });
    });
  }

  function load(key) {
    return openDb().then(function (db) {
      if (!db) {
        return localStorage.getItem(key) || "";
      }
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(STORE_NAME, "readonly");
          var req = tx.objectStore(STORE_NAME).get(key);
          req.onsuccess = function () {
            if (req.result) {
              resolve(req.result);
            } else {
              resolve(localStorage.getItem(key) || "");
            }
          };
          req.onerror = function () { resolve(localStorage.getItem(key) || ""); };
        } catch (err) {
          resolve(localStorage.getItem(key) || "");
        }
      });
    });
  }

  function remove(key) {
    try { localStorage.removeItem(key); } catch (err) {}
    return openDb().then(function (db) {
      if (!db) return;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(STORE_NAME, "readwrite");
          tx.objectStore(STORE_NAME).delete(key);
          tx.oncomplete = function () { resolve(); };
          tx.onerror = function () { resolve(); };
        } catch (err) {
          resolve();
        }
      });
    });
  }

  global.MTAMedia = {
    compressImageFile: compressImageFile,
    save: save,
    load: load,
    remove: remove
  };
})(window);
