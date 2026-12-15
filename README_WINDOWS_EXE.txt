Brahmani Milk Dairy, Gundau - Windows 10 / 11 Desktop Software Build Guide
===========================================================================

Windows (.EXE) बनाने की आसान विधि (Installer + Portable EXE):

1. अपने Windows 10 या Windows 11 कंप्यूटर पर Node.js (20 या 22 LTS) इंस्टॉल करें:
   https://nodejs.org/

2. इस ZIP फ़ाइल को किसी फ़ोल्डर (जैसे C:\BrahmaniDairyWindows) में Extract करें।

3. तरीका A (आसान - एक क्लिक):
   - फ़ोल्डर में मौजूद "BUILD_WINDOWS_EXE.bat" पर Double-Click करें।
   - यह अपने आप सभी पैकेज इंस्टॉल करके "release" फ़ोल्डर में Installer EXE और Portable EXE बना देगा।

4. तरीका B (Command Prompt / Terminal से):
   npm install
   npm run build
   npm run dist:win

5. तैयार EXE फ़ाइल कहाँ मिलेगी?
   - "release" फ़ोल्डर के अंदर:
     * Brahmani Milk Dairy Gundau-1.0.0-x64-nsis.exe  (Windows Installer - Desktop Shortcut के साथ)
     * Brahmani_Milk_Dairy_Gundau_Portable.exe       (बिना इंस्टॉल किए सीधे चलने वाली Portable EXE)

डेटा सुरक्षा:
- सारा डेटा ऑफलाइन सुरक्षित रहता है और सॉफ्टवेयर बंद/चालू करने पर सुरक्षित मिलता है।
- Backup & Restore स्क्रीन से JSON बैकअप लेकर Android Tablet के साथ भी डेटा Sync कर सकते हैं।
