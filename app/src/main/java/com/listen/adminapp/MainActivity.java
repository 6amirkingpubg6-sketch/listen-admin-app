package com.listen.adminapp;

import android.app.Activity;
import android.content.SharedPreferences;
import android.os.Bundle;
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
        web = new WebView(this);
        setContentView(web);
        WebSettings st = web.getSettings();
        st.setJavaScriptEnabled(true);
        st.setAllowFileAccess(false);
        st.setAllowContentAccess(false);
        web.addJavascriptInterface(new Bridge(), "Native");
        web.loadUrl("file:///android_asset/index.html");
    }
}
