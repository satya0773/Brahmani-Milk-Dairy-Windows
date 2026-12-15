import { FileArchive, MessageSquare, Monitor, Printer, Save, Send, Smartphone } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { AppSettings } from '../types/dairy';
import { getSmsConfig, saveSmsConfig, sendMilkEntrySms } from '../utils/smsService';

interface SettingsScreenProps {
  settings: AppSettings;
  onSave: (settings: AppSettings) => Promise<void>;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ settings, onSave }) => {
  const [dairyName, setDairyName] = useState(settings.dairyName);
  const [dairyLocation, setDairyLocation] = useState(settings.dairyLocation);
  const [printerFormat, setPrinterFormat] = useState<'A4' | '80mm'>(settings.printerFormat);
  const [defaultCommission, setDefaultCommission] = useState(String(settings.defaultCommission));
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Phone SMS Gateway Settings
  const initialSms = getSmsConfig();
  const [smsEnabled, setSmsEnabled] = useState(initialSms.enabled);
  const [smsGatewayUrl, setSmsGatewayUrl] = useState(initialSms.gatewayUrl);
  const [smsApiKey, setSmsApiKey] = useState(initialSms.apiKey);
  const [testPhone, setTestPhone] = useState('');
  const [smsStatus, setSmsStatus] = useState<string | null>(null);
  const [sendingTest, setSendingTest] = useState(false);

  useEffect(() => {
    setDairyName(settings.dairyName);
    setDairyLocation(settings.dairyLocation);
    setPrinterFormat(settings.printerFormat);
    setDefaultCommission(String(settings.defaultCommission));
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave({
      id: 'default',
      dairyName: dairyName.trim() || 'Brahmani Milk Dairy, Gundau',
      dairyLocation: dairyLocation.trim() || 'ब्राह्मणी मिल्क डेयरी, गुंदाऊ',
      printerFormat,
      defaultCommission: parseFloat(defaultCommission) || 0,
      updatedAt: new Date().toISOString(),
    });
    saveSmsConfig({
      enabled: smsEnabled,
      gatewayUrl: smsGatewayUrl.trim(),
      apiKey: smsApiKey.trim(),
    });
    setStatusMsg('सेटिंग्स सफलतापूर्वक सेव हो गईं।');
  };

  const handleSaveSmsOnly = () => {
    saveSmsConfig({
      enabled: smsEnabled,
      gatewayUrl: smsGatewayUrl.trim(),
      apiKey: smsApiKey.trim(),
    });
    setSmsStatus('SMS Gateway सेटिंग्स सेव हो गईं।');
  };

  const handleTestSms = async () => {
    if (!testPhone.trim()) {
      setSmsStatus('कृपया टेस्ट करने के लिए 10 अंकों का मोबाइल नंबर डालें।');
      return;
    }
    saveSmsConfig({
      enabled: true,
      gatewayUrl: smsGatewayUrl.trim(),
      apiKey: smsApiKey.trim(),
    });
    setSendingTest(true);
    setSmsStatus(null);
    const res = await sendMilkEntrySms(
      testPhone.trim(),
      `${dairyName || 'Brahmani Milk Dairy'}: Test SMS safaltapurvak connect ho gaya hai.`
    );
    setSendingTest(false);
    if (res.ok) {
      setSmsStatus('Test SMS सफलतापूर्वक भेज दिया गया!');
    } else {
      setSmsStatus(`SMS भेजने में त्रुटि: ${res.error}`);
    }
  };

  return (
    <div className="max-w-[1120px] mx-auto space-y-5">
      <form onSubmit={handleSubmit} className="bg-white border border-[#D1E5DF] rounded-xl overflow-hidden">
        <div className="px-6 py-4 bg-[#ECFDF5] border-b border-[#D1E5DF]">
          <h1 className="text-lg font-bold text-teal-950">Settings (सॉफ्टवेयर सेटिंग्स)</h1>
          <p className="text-xs text-teal-800 mt-0.5">
            डेयरी का नाम, प्रिंटर फॉर्मेट और डिफ़ॉल्ट कमीशन सेट करें
          </p>
        </div>

        <div className="p-6 space-y-5">
          {statusMsg && (
            <div className="px-4 py-2.5 rounded-lg text-sm font-medium bg-[#ECFDF5] text-teal-900 border border-[#A7F3D0]">
              {statusMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Dairy Name (डेयरी का नाम)
              </label>
              <input
                type="text"
                value={dairyName}
                onChange={(e) => setDairyName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6DCD5] rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Dairy Center Location / Sub-title
              </label>
              <input
                type="text"
                value={dairyLocation}
                onChange={(e) => setDairyLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6DCD5] rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Default Printer Layout
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPrinterFormat('A4')}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg border flex items-center justify-center gap-2 cursor-pointer ${
                    printerFormat === 'A4'
                      ? 'bg-teal-700 text-white border-teal-800'
                      : 'bg-white text-slate-700 border-[#C6DCD5]'
                  }`}
                >
                  <Printer className="w-4 h-4" />
                  <span>A4 Sheet Printer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPrinterFormat('80mm')}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg border flex items-center justify-center gap-2 cursor-pointer ${
                    printerFormat === '80mm'
                      ? 'bg-teal-700 text-white border-teal-800'
                      : 'bg-white text-slate-700 border-[#C6DCD5]'
                  }`}
                >
                  <Printer className="w-4 h-4" />
                  <span>Normal / 80mm Slip</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Default Commission (₹)
              </label>
              <input
                type="number"
                step="0.01"
                value={defaultCommission}
                onChange={(e) => setDefaultCommission(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6DCD5] rounded-lg focus:outline-none focus:border-teal-700 font-mono-tabular"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold bg-teal-700 hover:bg-teal-800 text-white rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </button>
          </div>
        </div>
      </form>

      {/* Phone SIM Auto-SMS Settings (Traccar SMS Gateway) */}
      <div className="bg-white border border-[#D1E5DF] rounded-xl overflow-hidden">
        <div className="px-6 py-4 bg-[#ECFDF5] border-b border-[#D1E5DF] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="w-5 h-5 text-teal-800" />
            <div>
              <h2 className="text-base font-bold text-teal-950">
                Phone SIM Auto-SMS Settings (Traccar SMS Gateway)
              </h2>
              <p className="text-xs text-teal-800">
                दूध की एंट्री सेव होते ही फोन के SIM से ग्राहक को ऑटोमैटिक SMS भेजें
              </p>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-bold text-teal-950 cursor-pointer">
            <input
              type="checkbox"
              checked={smsEnabled}
              onChange={(e) => setSmsEnabled(e.target.checked)}
              className="w-4 h-4 accent-teal-700"
            />
            <span>{smsEnabled ? 'Auto-SMS ON' : 'Auto-SMS OFF'}</span>
          </label>
        </div>

        <div className="p-6 space-y-4">
          {smsStatus && (
            <div className="px-4 py-2.5 rounded-lg text-sm font-medium bg-[#ECFDF5] text-teal-900 border border-[#A7F3D0]">
              {smsStatus}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Phone Gateway URL (Traccar App का Local URL)
              </label>
              <input
                type="text"
                placeholder="http://192.168.43.1:8082"
                value={smsGatewayUrl}
                onChange={(e) => setSmsGatewayUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6DCD5] rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                API Key / Token (Traccar App से कॉपी करें)
              </label>
              <input
                type="text"
                placeholder="Traccar API Key"
                value={smsApiKey}
                onChange={(e) => setSmsApiKey(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6DCD5] rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3 pt-2 border-t border-[#E6F1EE]">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Test Mobile Number (जांचने के लिए नंबर)
              </label>
              <input
                type="text"
                placeholder="98XXXXXXXX"
                value={testPhone}
                onChange={(e) => setTestPhone(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#C6DCD5] rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>

            <button
              type="button"
              onClick={handleSaveSmsOnly}
              className="px-4 py-2 text-sm font-semibold bg-teal-700 hover:bg-teal-800 text-white rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save SMS Settings</span>
            </button>

            <button
              type="button"
              disabled={sendingTest}
              onClick={handleTestSms}
              className="px-4 py-2 text-sm font-semibold bg-[#ECFDF5] hover:bg-[#D1FAE5] text-teal-900 border border-[#A7F3D0] rounded-lg flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Send className="w-4 h-4 text-teal-700" />
              <span>{sendingTest ? 'Sending...' : 'Test SMS भेजें'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-[#D1E5DF] rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-teal-800 flex items-center justify-center shrink-0">
              <Monitor className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Windows Desktop Edition</h2>
              <p className="text-xs text-slate-600">Brahmani Milk Dairy — Offline Desktop Software</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#D1E5DF] rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-teal-800 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">SMS Gateway Setup</h2>
              <p className="text-xs text-slate-600">
                Android फोन में Traccar SMS Gateway चालू रखें और PC को उसी Wi-Fi/Hotspot से जोड़ें।
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
