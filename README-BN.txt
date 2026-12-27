ANISI CALLECTION - GOOGLE SEARCH SETUP PACK

এই প্যাকের ফাইলগুলো বর্তমান GitHub Pages repository-র ROOT directory-তে রাখুন:
- googleb83a4911d1493f8d.html  (ফাইলের নাম/ভেতরের লেখা পরিবর্তন করবেন না)
- robots.txt
- sitemap.xml

SEO-HEAD-SNIPPET.html ফাইলটি সরাসরি upload করবেন না। এর ভেতরের snippet বর্তমান live site's index.html ফাইলের <head> অংশে বসাতে হবে। আগের title/description থাকলে সেগুলো replace করুন; duplicate করবেন না। বর্তমান index.html সম্পূর্ণ replace করবেন না, কারণ ZIP-এর পুরনো index.html-এ live site-এর পরের PDF Library section নাও থাকতে পারে।

DEPLOY STEPS
1. GitHub repository খুলুন: https://github.com/rahamananisur32641-cmd/Anisi-callection (repository path/name ভুল হলে নিজের repository খুলুন)।
2. Add file > Upload files দিয়ে verification HTML, robots.txt, sitemap.xml root-এ upload করুন। Root মানে index.html যে folder-এ আছে, সেই folder।
3. বর্তমান index.html-এর <head>-এ SEO-HEAD-SNIPPET.html-এর snippet বসান; duplicate title/description এড়ান।
4. Commit changes করুন এবং GitHub Pages deployment শেষ হওয়া পর্যন্ত অপেক্ষা করুন।
5. Browser-এ এই URL খুলে দেখুন এবং নিশ্চিত করুন ফাইলটি raw verification text দেখায়:
   https://rahamananisur32641-cmd.github.io/Anisi-callection/googleb83a4911d1493f8d.html
6. Google Search Console: https://search.google.com/search-console
   URL-prefix property হিসেবে ঠিক এই URL দিন:
   https://rahamananisur32641-cmd.github.io/Anisi-callection/
7. HTML file verification method নির্বাচন করে Verify চাপুন। Verification সফল না হওয়া পর্যন্ত ফাইলটি repository থেকে মুছবেন না।
8. Search Console > Sitemaps-এ sitemap.xml submit করুন।
9. URL Inspection-এ homepage URL দিন, Test Live URL করুন, তারপর Request Indexing চাপুন।

IMPORTANT
- Google indexing বা ranking-এর নির্দিষ্ট সময়/প্রথম পৃষ্ঠায় স্থান নিশ্চিত করে না। Sitemap জমা দিলেই index নিশ্চিত হয় না।
- PDF বইয়ের প্রতিটি আলাদা PDF URL sitemap-এ যোগ করা হয়নি, কারণ public permanent PDF URL-গুলোর তালিকা যাচাই করা হয়নি।
- Contact phone/address, product details এবং social profile সত্য তথ্য দিয়ে সাইটে দৃশ্যমানভাবে যোগ করুন। কল্পিত business তথ্য schema-তে যোগ করবেন না।
- GitHub repository-তে পরিবর্তন commit করার অনুমতি না থাকায় এই প্যাক তৈরি করা হয়েছে; আমি আপনার GitHub account-এ নিজে commit/deploy করিনি।
