package com.listen.adminapp;

import android.app.Activity;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

public class MainActivity extends Activity {
    static final String BASE = "https://listen-to-mme.duckdns.org";
    WebView web;
    long pausedAt = 0;

    void reply(final String id, final int status) {
        runOnUiThread(() -> web.evaluateJavascript(
                "onNative(" + JSONObject.quote(id) + ",{\"status\":" + status + ",\"body\":\"{}\"})", null));
    }

    void buzz(String kind) {
        try {
            Vibrator v;
            if (Build.VERSION.SDK_INT >= 31) {
                v = getSystemService(VibratorManager.class).getDefaultVibrator();
            } else {
                v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
            }
            if (v == null || !v.hasVibrator()) {
                return;
            }
            VibrationEffect e;
            if ("ok".equals(kind)) {
                e = VibrationEffect.createWaveform(new long[]{0, 16, 55, 26}, new int[]{0, 130, 0, 210}, -1);
            } else if ("bad".equals(kind)) {
                e = VibrationEffect.createWaveform(new long[]{0, 38, 45, 38, 45, 55}, new int[]{0, 220, 0, 220, 0, 255}, -1);
            } else if ("tick".equals(kind)) {
                e = VibrationEffect.createOneShot(9, 90);
            } else {
                e = VibrationEffect.createOneShot(18, 150);
            }
            v.vibrate(e);
        } catch (Exception ex) {
        }
    }

    class Bridge {
        SharedPreferences sp = getSharedPreferences("listen", MODE_PRIVATE);

        @JavascriptInterface
        public String get(String k) {
            return sp.getString(k, "");
        }

        @JavascriptInterface
        public void set(String k, String v) {
            sp.edit().putString(k, v).apply();
        }

        @JavascriptInterface
        public void hap(final String kind) {
            buzz(kind);
        }

        @JavascriptInterface
        public boolean night() {
            int m = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
            return m == Configuration.UI_MODE_NIGHT_YES;
        }

        @JavascriptInterface
        public void bar(final String color, final boolean light) {
            runOnUiThread(() -> {
                try {
                    int col = Color.parseColor(color);
                    getWindow().setStatusBarColor(col);
                    getWindow().setNavigationBarColor(col);
                    View d = getWindow().getDecorView();
                    int f = d.getSystemUiVisibility();
                    int m = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                    d.setSystemUiVisibility(light ? (f | m) : (f & ~m));
                    web.setBackgroundColor(col);
                } catch (Exception e) {
                }
            });
        }

        @JavascriptInterface
        public boolean bioAvail() {
            try {
                if (Build.VERSION.SDK_INT >= 30) {
                    BiometricManager bm = MainActivity.this.getSystemService(BiometricManager.class);
                    return bm.canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_STRONG
                            | BiometricManager.Authenticators.DEVICE_CREDENTIAL) == BiometricManager.BIOMETRIC_SUCCESS;
                }
                if (Build.VERSION.SDK_INT >= 29) {
                    BiometricManager bm = MainActivity.this.getSystemService(BiometricManager.class);
                    return bm.canAuthenticate() == BiometricManager.BIOMETRIC_SUCCESS;
                }
                if (Build.VERSION.SDK_INT >= 28) {
                    return getPackageManager().hasSystemFeature(PackageManager.FEATURE_FINGERPRINT);
                }
            } catch (Exception e) {
            }
            return false;
        }

        @JavascriptInterface
        public void bio(final String id) {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT < 28) {
                    reply(id, 0);
                    return;
                }
                try {
                    BiometricPrompt.Builder b = new BiometricPrompt.Builder(MainActivity.this)
                            .setTitle("LiStEn Admin")
                            .setSubtitle("برای ادامه هویتت را تأیید کن");
                    if (Build.VERSION.SDK_INT >= 30) {
                        b.setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_STRONG
                                | BiometricManager.Authenticators.DEVICE_CREDENTIAL);
                    } else {
                        b.setNegativeButton("انصراف", getMainExecutor(), (d, w) -> reply(id, 0));
                    }
                    b.build().authenticate(new CancellationSignal(), getMainExecutor(),
                            new BiometricPrompt.AuthenticationCallback() {
                                @Override
                                public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) {
                                    reply(id, 200);
                                }

                                @Override
                                public void onAuthenticationError(int code, CharSequence msg) {
                                    reply(id, 0);
                                }
                            });
                } catch (Exception e) {
                    reply(id, 0);
                }
            });
        }

        @JavascriptInterface
        public void post(final String id, final String path, final String json, final String session) {
            new Thread(() -> {
                String out;
                try {
                    HttpURLConnection c = (HttpURLConnection) new URL(BASE + path).openConnection();
                    c.setRequestMethod("POST");
                    c.setConnectTimeout(15000);
                    c.setReadTimeout(130000);
                    c.setDoOutput(true);
                    c.setRequestProperty("Content-Type", "application/json");
                    if (!session.isEmpty()) {
                        c.setRequestProperty("Authorization", "Bearer " + session);
                    }
                    try (OutputStream o = c.getOutputStream()) {
                        o.write(json.getBytes(StandardCharsets.UTF_8));
                    }
                    int code = c.getResponseCode();
                    InputStream is = code < 400 ? c.getInputStream() : c.getErrorStream();
                    ByteArrayOutputStream b = new ByteArrayOutputStream();
                    byte[] buf = new byte[4096];
                    int n;
                    while (is != null && (n = is.read(buf)) > 0) {
                        b.write(buf, 0, n);
                    }
                    out = "{\"status\":" + code + ",\"body\":" + JSONObject.quote(b.toString("UTF-8")) + "}";
                } catch (Exception e) {
                    out = "{\"status\":0,\"body\":\"\"}";
                }
                final String res = out;
                runOnUiThread(() -> web.evaluateJavascript(
                        "onNative(" + JSONObject.quote(id) + "," + res + ")", null));
            }).start();
        }
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        int bg = Color.parseColor("#02060D");
        web = new WebView(this);
        web.setBackgroundColor(bg);
        setContentView(web);
        getWindow().setStatusBarColor(bg);
        getWindow().setNavigationBarColor(bg);
        WebSettings st = web.getSettings();
        st.setJavaScriptEnabled(true);
        st.setAllowFileAccess(false);
        st.setAllowContentAccess(false);
        if (Build.VERSION.SDK_INT >= 29) {
            st.setForceDark(WebSettings.FORCE_DARK_OFF);
        }
        web.addJavascriptInterface(new Bridge(), "Native");
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        if (web != null) {
            web.evaluateJavascript("window.sysTheme&&sysTheme()", null);
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        pausedAt = SystemClock.elapsedRealtime();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (pausedAt > 0 && SystemClock.elapsedRealtime() - pausedAt > 60000 && web != null) {
            web.evaluateJavascript("window.autoLock&&autoLock()", null);
        }
        if (web != null) {
            web.evaluateJavascript("window.sysTheme&&sysTheme()", null);
        }
        pausedAt = 0;
    }

    @Override
    public void onBackPressed() {
        moveTaskToBack(true);
    }
}
