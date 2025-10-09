import React, { useState } from 'react';
import { Wallet, Send, QrCode, History, Settings, Plus, ArrowUpRight, ArrowDownLeft, User, Eye, EyeOff, CheckCircle, Shield } from 'lucide-react';

const currencies = {
  USD: { symbol: '$', rate: 1, flag: '🇺🇸' },
  EUR: { symbol: '€', rate: 0.92, flag: '🇪🇺' },
  GBP: { symbol: '£', rate: 0.79, flag: '🇬🇧' },
  INR: { symbol: '₹', rate: 83.12, flag: '🇮🇳' }
};

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [baseBalance] = useState(1250.75);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [showBalance, setShowBalance] = useState(true);
  const [showCurrencySelector, setShowCurrencySelector] = useState(false);

  const userProfile = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    verified: true,
    kycStatus: 'verified',
    memberSince: 'January 2024'
  };

  const transactions = [
    { id: 1, type: 'received', amount: 500, from: 'Alice', date: '2024-03-15', time: '10:30 AM', currency: 'USD' },
    { id: 2, type: 'sent', amount: 150, to: 'Bob', date: '2024-03-14', time: '03:45 PM', currency: 'USD' },
    { id: 3, type: 'received', amount: 300, from: 'Charlie', date: '2024-03-13', time: '11:20 AM', currency: 'EUR' },
    { id: 4, type: 'sent', amount: 75, to: 'Dana', date: '2024-03-12', time: '09:15 AM', currency: 'USD' },
    { id: 5, type: 'received', amount: 200, from: 'Eve', date: '2024-03-11', time: '02:30 PM', currency: 'GBP' },
    { id: 6, type: 'sent', amount: 425, to: 'Frank', date: '2024-03-10', time: '04:50 PM', currency: 'USD' },
  ];

  const convertAmount = (amount, fromCurrency = 'USD') => {
    const amountInUSD = amount / currencies[fromCurrency].rate;
    return amountInUSD * currencies[selectedCurrency].rate;
  };

  const balance = baseBalance * currencies[selectedCurrency].rate;

  const formatCurrency = (amount, currency = selectedCurrency) => {
    const symbol = currencies[currency]?.symbol || '$';
    return `${symbol}${amount.toFixed(2)}`;
  };

  const renderHome = () => (
    <div className="flex-1 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">Total Balance</p>
            <div className="flex items-center gap-3">
              {showBalance ? (
                <h1 className="text-4xl font-bold">{formatCurrency(balance)}</h1>
              ) : (
                <h1 className="text-4xl font-bold">••••••</h1>
              )}
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="bg-blue-700 hover:bg-blue-600 p-2 rounded-full transition-colors"
              >
                {showBalance ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <button
                onClick={() => setShowCurrencySelector(!showCurrencySelector)}
                className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded-full transition-colors text-sm font-semibold flex items-center gap-2"
              >
                <span>{currencies[selectedCurrency].flag}</span>
                <span>{selectedCurrency}</span>
              </button>
              {showCurrencySelector && (
                <div className="absolute right-0 mt-2 bg-white rounded-2xl shadow-xl p-2 w-48 z-10">
                  {Object.keys(currencies).map(curr => (
                    <button
                      key={curr}
                      onClick={() => {
                        setSelectedCurrency(curr);
                        setShowCurrencySelector(false);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-3 ${
                        selectedCurrency === curr ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-xl">{currencies[curr].flag}</span>
                      <div>
                        <div className="font-semibold">{curr}</div>
                        <div className="text-xs text-gray-500">{currencies[curr].symbol}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => setActiveTab('profile')}
              className="bg-blue-700 hover:bg-blue-600 p-3 rounded-full transition-colors"
            >
              <Settings size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-2xl flex flex-col items-center gap-2 transition-colors">
            <div className="bg-white/30 p-3 rounded-full">
              <Send size={20} />
            </div>
            <span className="text-sm font-medium">Send</span>
          </button>

          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-2xl flex flex-col items-center gap-2 transition-colors">
            <div className="bg-white/30 p-3 rounded-full">
              <QrCode size={20} />
            </div>
            <span className="text-sm font-medium">Receive</span>
          </button>

          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-2xl flex flex-col items-center gap-2 transition-colors">
            <div className="bg-white/30 p-3 rounded-full">
              <Plus size={20} />
            </div>
            <span className="text-sm font-medium">Add</span>
          </button>
        </div>
      </div>

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Recent Transactions</h2>
          <button
            onClick={() => setActiveTab('history')}
            className="text-blue-600 text-sm font-medium hover:text-blue-700"
          >
            See All
          </button>
        </div>

        <div className="space-y-3">
          {transactions.slice(0, 4).map(tx => {
            const Icon = tx.type === 'received' ? ArrowDownLeft : ArrowUpRight;
            const convertedAmount = convertAmount(tx.amount, tx.currency);
            return (
              <div key={tx.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${tx.type === 'received' ? 'bg-green-100' : 'bg-orange-100'}`}>
                    <Icon size={20} className={tx.type === 'received' ? 'text-green-600' : 'text-orange-600'} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {tx.type === 'received' ? `From ${tx.from}` : `To ${tx.to}`}
                    </p>
                    <p className="text-sm text-gray-500">{tx.date} • {tx.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-bold text-lg block ${tx.type === 'received' ? 'text-green-600' : 'text-orange-600'}`}>
                    {tx.type === 'received' ? '+' : '-'}{formatCurrency(convertedAmount)}
                  </span>
                  {tx.currency !== selectedCurrency && (
                    <span className="text-xs text-gray-500">{tx.amount} {tx.currency}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="flex-1 p-6 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Transaction History</h1>

      <div className="space-y-3">
        {transactions.map(tx => {
          const Icon = tx.type === 'received' ? ArrowDownLeft : ArrowUpRight;
          const convertedAmount = convertAmount(tx.amount, tx.currency);
          return (
            <div key={tx.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${tx.type === 'received' ? 'bg-green-100' : 'bg-orange-100'}`}>
                    <Icon size={20} className={tx.type === 'received' ? 'text-green-600' : 'text-orange-600'} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {tx.type === 'received' ? `From ${tx.from}` : `To ${tx.to}`}
                    </p>
                    <p className="text-sm text-gray-500">{tx.date} • {tx.time}</p>
                    <p className="text-xs text-gray-400 mt-1">Original: {currencies[tx.currency].symbol}{tx.amount} {tx.currency}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-bold text-lg block ${tx.type === 'received' ? 'text-green-600' : 'text-orange-600'}`}>
                    {tx.type === 'received' ? '+' : '-'}{formatCurrency(convertedAmount)}
                  </span>
                  {tx.currency !== selectedCurrency && (
                    <span className="text-xs text-gray-500 block mt-1">
                      Rate: {(currencies[selectedCurrency].rate / currencies[tx.currency].rate).toFixed(4)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderWallet = () => (
    <div className="flex-1 p-6 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Wallet</h1>
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-3xl shadow-lg mb-6">
        <div className="mb-8">
          <p className="text-blue-100 text-sm mb-2">Available Balance</p>
          <div className="flex items-center gap-3">
            {showBalance ? (
              <h2 className="text-4xl font-bold">{formatCurrency(balance)}</h2>
            ) : (
              <h2 className="text-4xl font-bold">••••••</h2>
            )}
          </div>
          <p className="text-blue-200 text-sm mt-2">Currency: {selectedCurrency}</p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
          <p className="text-blue-100 text-xs mb-1">Wallet Address</p>
          <p className="font-mono text-sm break-all">0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb4</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-4">
        <h3 className="font-semibold text-gray-800 mb-4">Exchange Rates</h3>
        <div className="space-y-3">
          {Object.entries(currencies).map(([curr, data]) => (
            <div key={curr} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{data.flag}</span>
                <span className="font-medium text-gray-700">{curr}</span>
              </div>
              <span className="text-gray-600">{data.symbol} {data.rate.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl font-semibold transition-colors">
          Send Money
        </button>
        <button className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-2xl font-semibold transition-colors">
          Receive Money
        </button>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="flex-1 p-6 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Profile</h1>

      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-3xl shadow-lg mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-white/20 p-4 rounded-full">
            <User size={40} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{userProfile.name}</h2>
            <p className="text-blue-100">{userProfile.email}</p>
          </div>
        </div>

        {userProfile.verified && (
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-3">
            <CheckCircle size={24} className="text-green-300" />
            <div>
              <p className="font-semibold">Verified Account</p>
              <p className="text-sm text-blue-100">KYC Verified • Member since {userProfile.memberSince}</p>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Verification Status</h3>
            <Shield size={20} className="text-green-600" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <span className="text-gray-700">Email Verification</span>
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <span className="text-gray-700">Phone Verification</span>
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <span className="text-gray-700">Identity Verification</span>
              <CheckCircle size={20} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4">Account Settings</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <p className="font-medium text-gray-800">Privacy Settings</p>
              <p className="text-sm text-gray-500">Manage your privacy preferences</p>
            </button>
            <button className="w-full text-left p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <p className="font-medium text-gray-800">Security</p>
              <p className="text-sm text-gray-500">Password, 2FA, and more</p>
            </button>
            <button className="w-full text-left p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <p className="font-medium text-gray-800">Notifications</p>
              <p className="text-sm text-gray-500">Email and push notifications</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {activeTab === 'home' && renderHome()}
      {activeTab === 'wallet' && renderWallet()}
      {activeTab === 'history' && renderHistory()}
      {activeTab === 'profile' && renderProfile()}

      <nav className="bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
        <div className="flex justify-around items-center max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'home' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Wallet size={24} />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => setActiveTab('wallet')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'wallet' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <QrCode size={24} />
            <span className="text-xs font-medium">Wallet</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'history' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <History size={24} />
            <span className="text-xs font-medium">History</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'profile' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <User size={24} />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
