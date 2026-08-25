import { useEffect, useRef } from "react";
import { Capacitor } from "@capacitor/core";
import { App as CapApp } from "@capacitor/app";
import { StatusBar, Style } from "@capacitor/status-bar";

export function useNativeShell({ onBack }) {
  const onBackRef = useRef(onBack);

  useEffect(() => {
    onBackRef.current = onBack;
  }, [onBack]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;

    StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {});
    StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
    StatusBar.setBackgroundColor({ color: "#00000000" }).catch(() => {});

    let handle;
    const pending = CapApp.addListener("backButton", () => {
      const consumed = onBackRef.current?.() ?? false;
      if (!consumed) {
        CapApp.exitApp();
      }
    }).then((listener) => {
      handle = listener;
    });

    return () => {
      pending.then(() => handle?.remove());
    };
  }, []);
}
