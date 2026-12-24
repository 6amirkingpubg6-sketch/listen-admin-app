var ERR_TABLE = String.raw`ModuleNotFoundError~ModuleNotFoundError~پیدا نشدن ماژول
ImportError~ImportError~خطای واردسازی
IndentationError~IndentationError~خطای تورفتگی کد
TabError~TabError~استفاده نادرست از فاصله و تب
SyntaxError|invalid syntax~SyntaxError~خطای نحوی
RecursionError|maximum recursion depth~RecursionError~عبور از عمق مجاز فراخوانی بازگشتی
MemoryError~MemoryError~کمبود حافظه
ZeroDivisionError~ZeroDivisionError~تقسیم بر صفر
UnboundLocalError~UnboundLocalError~استفاده از متغیر محلی پیش از مقداردهی
NameError~NameError~نام تعریف‌نشده
AttributeError~AttributeError~ویژگی یا متد موجود نیست
KeyError~KeyError~کلید موردنظر وجود ندارد
IndexError~IndexError~اندیس خارج از محدوده
TypeError~TypeError~نوع داده نامعتبر
ValueError~ValueError~مقدار نامعتبر
UnicodeDecodeError~UnicodeDecodeError~خطای رمزگشایی یونیکد
UnicodeEncodeError~UnicodeEncodeError~خطای کدگذاری یونیکد
JSONDecodeError~JSONDecodeError~خطای رمزگشایی JSON
OverflowError~OverflowError~سرریز مقدار عددی
AssertionError~AssertionError~شکست شرط تأییدی
NotImplementedError~NotImplementedError~قابلیت پیاده‌سازی‌نشده
EOFError~EOFError~دریافت پایان ورودی غیرمنتظره
KeyboardInterrupt~KeyboardInterrupt~توقف برنامه توسط کاربر
StopIteration~StopIteration~پایان تکرارگر
CancelledError~CancelledError~لغو عملیات ناهمگام
was never awaited~Coroutine Never Awaited~اجرای Coroutine بدون Await
Task exception was never retrieved~Task Exception Lost~دریافت‌نشدن استثنای وظیفه
Event loop is closed~Event Loop Closed~حلقه رویداد بسته شده
event loop is already running~Event Loop Running~حلقه رویداد از قبل در حال اجراست
ReferenceError~ReferenceError~ارجاع به متغیر تعریف‌نشده
RangeError~RangeError~مقدار خارج از محدوده
Unhandled Promise Rejection~Promise Rejection~رد شدن Promise بدون مدیریت
TelegramNotFound|chat not found~ChatNotFound~گفت‌وگو پیدا نشد
message is not modified~MessageNotModified~پیام تغییری نکرده است
query is too old~Callback Query Expired~درخواست بازگشتی منقضی شده
TelegramRetryAfter|Flood control~TelegramRetryAfter~نیاز به صبر پیش از درخواست مجدد
TelegramBadRequest~TelegramBadRequest~درخواست نامعتبر به تلگرام
TelegramUnauthorizedError~TelegramUnauthorized~احراز هویت ناموفق
TelegramForbiddenError|bot was blocked~TelegramForbidden~دسترسی ممنوع یا ربات مسدود شده
TelegramNetworkError~TelegramNetworkError~خطای شبکه تلگرام
TelegramServerError~TelegramServerError~خطای سرور تلگرام
TelegramConflictError|terminated by other getUpdates~Polling Conflict~تعارض دریافت به روش پولینگ
FileNotFoundError|No such file or directory~FileNotFoundError~فایل پیدا نشد
FileExistsError|File exists~FileExistsError~فایل از قبل وجود دارد
PermissionError|Permission denied|Operation not permitted~Permission Denied~مجوز دسترسی کافی نیست
IsADirectoryError|Is a directory~IsADirectoryError~مسیر موردنظر یک پوشه است
NotADirectoryError|Not a directory~NotADirectoryError~مسیر موردنظر پوشه نیست
Directory not empty~Directory Not Empty~پوشه خالی نیست
BrokenPipeError|Broken pipe~BrokenPipeError~ارتباط لوله‌ای قطع شد
No space left on device~Disk Full~فضای دیسک تمام شده
Read-only file system~Read-only Filesystem~فایل‌سیستم فقط‌خواندنی
Too many open files~File Descriptor Limit~رسیدن به محدودیت شناسه فایل
Input/output error~Disk I/O Error~خطای ورودی و خروجی دیسک
Segmentation fault|core dumped~Segmentation Fault~خطای دسترسی غیرمجاز به حافظه
Cannot allocate memory|Out of memory|oom-kill|Killed process~OOM Kill~متوقف‌شدن فرایند به دلیل کمبود حافظه
command not found~Command Not Found~دستور پیدا نشد
Address already in use|EADDRINUSE~Port Already in Use~پورت از قبل در حال استفاده است
ConnectionRefusedError|Connection refused~Connection Refused~اتصال رد شد
ConnectionResetError|Connection reset~Connection Reset~اتصال بازنشانی شد
ConnectionAbortedError~ConnectionAborted~اتصال لغو شد
Name or service not known|Temporary failure in name resolution|getaddrinfo failed|Could not resolve host~DNS Resolution Failure~شکست تبدیل نام دامنه به IP
Network is unreachable~Network Unreachable~شبکه در دسترس نیست
No route to host|Host is unreachable~Host Unreachable~میزبان در دسترس نیست
CERTIFICATE_VERIFY_FAILED|certificate verify failed~Certificate Failure~شکست اعتبارسنجی گواهی
SSLError|SSL: ~SSL Error~خطای SSL
Too Many Requests|HTTP/[\d.]+ 429~429 Too Many Requests~تعداد درخواست‌ها بیش از حد مجاز است
Bad Gateway|HTTP/[\d.]+ 502~502 Bad Gateway~پاسخ نامعتبر از سرور بالادستی
Service Unavailable|HTTP/[\d.]+ 503~503 Service Unavailable~سرویس در دسترس نیست
Gateway Time-?out|HTTP/[\d.]+ 504~504 Gateway Timeout~پایان مهلت پاسخ سرور بالادستی
Internal Server Error|HTTP/[\d.]+ 500~500 Server Error~خطای داخلی سرور
HTTP/[\d.]+ 404|404 Not Found~404 Not Found~منبع پیدا نشد
HTTP/[\d.]+ 403|403 Forbidden~403 Forbidden~دسترسی ممنوع
HTTP/[\d.]+ 401|401 Unauthorized~401 Unauthorized~احراز هویت ناموفق
HTTP/[\d.]+ 400|Bad Request~400 Bad Request~درخواست نامعتبر
TimeoutError|timed out~Timeout~پایان مهلت اتصال
database is locked~Database Locked~پایان مهلت قفل پایگاه داده
no such table|no such column~Schema Mismatch~عدم تطابق ساختار پایگاه داده
IntegrityError|UNIQUE constraint failed|FOREIGN KEY constraint failed~IntegrityError~نقض یکپارچگی داده
OperationalError~OperationalError~خطای عملیاتی پایگاه داده
ProgrammingError~ProgrammingError~خطای برنامه‌نویسی در عملیات پایگاه داده
DatabaseError~DatabaseError~خطای عمومی پایگاه داده
Deadlock~Deadlock~بن‌بست اجرایی
Unit \S+ (could not be found|not found)~Service Not Found~سرویس پیدا نشد
Failed to start|failed with result|Job for \S+ failed~Service Start Failure~شکست راه‌اندازی سرویس
Unable to locate package|dpkg: error|E: Unable to~Package Install Failure~شکست نصب بسته
could not find a version that satisfies~Package Resolution Failure~شکست حل وابستگی بسته
Dependency failed|Failed dependencies~Broken Dependency~وابستگی خراب
BUILD FAILED|Build failed~Build Failure~شکست ساخت برنامه
rate_limit|Rate limit reached~Model Rate Limit~محدودیت تعداد درخواست مدل
context_length|maximum context length~Context Window Exceeded~عبور از ظرفیت پنجره زمینه
invalid_api_key|Incorrect API key~Provider Auth Failure~شکست احراز هویت ارائه‌دهنده مدل
Traceback \(most recent call last\)~Traceback~گزارش خطای برنامه
\bFATAL\b|\bCRITICAL\b~FATAL~خطای بحرانی
\bERROR\b~ERROR~خطای اجرایی`;

var ERR_LIST = [];
ERR_TABLE.split("\n").forEach(function (ln) {
  var p = ln.split("~");
  if (p.length < 3) return;
  try { ERR_LIST.push({ re: new RegExp(p[0], "i"), name: p[1], fa: p[2] }); } catch (e) {}
});

function errFromLine(line) {
  for (var i = 0; i < ERR_LIST.length; i++) {
    if (ERR_LIST[i].re.test(line)) return { name: ERR_LIST[i].name, fa: ERR_LIST[i].fa };
  }
  return null;
}

function detectError(text, code) {
  text = String(text || "");
  var tail = text.length > 60000 ? text.slice(-60000) : text;
  if (/Traceback \(most recent call last\)/.test(tail)) {
    var m, last = "", re = /^[ \t]*([\w.]*(?:Error|Exception|Interrupt|Exit))\b.*$/gm;
    while ((m = re.exec(tail)) !== null) last = m[0];
    if (last) {
      var f = errFromLine(last);
      if (f) return f;
      var nm = last.trim().split(/[:\s]/)[0].split(".").pop();
      return { name: nm, fa: "خطای زمان اجرا" };
    }
  }
  var hit = errFromLine(tail);
  if (hit) return hit;
  if (code === -9) return { name: "Process Killed", fa: "فرایند متوقف شد" };
  if (code === 137) return { name: "Killed (SIGKILL)", fa: "فرایند با سیگنال KILL متوقف شد" };
  if (code === 124) return { name: "Timeout", fa: "پایان مهلت اجرا" };
  if (code === 130) return { name: "KeyboardInterrupt", fa: "توقف برنامه توسط کاربر" };
  if (code === 126) return { name: "Permission Denied", fa: "مجوز اجرا وجود ندارد" };
  if (code != null && code !== 0) return { name: "EXIT CODE " + code, fa: "دستور با خطا تمام شد" };
  return null;
}
