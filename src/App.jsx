import React, { useState } from 'react';
import { Wallet, Send, QrCode, History, Settings, Plus, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [balance] = useState(1250.75);

  const transactions = [
    { id: 1, type: 'received', amount: 500, from: 'Alice', date: '2024-03-15', icon: ArrowDownLeft },
    { id: 2, type: 'sent', amount: 150, to: 'Bob', date: '2024-03-14', icon: ArrowUpRight },
    { id: 3, type: 'received', amount: 300, from: 'Charlie', date: '2024-03-13', icon: ArrowDownLeft },
    { id: 4, type: 'sent', amount: 75, to: 'Dana', date: '2024-03-12', icon: ArrowUpRight },
  ];

  const renderHome = () => (
    <div className="flex-1 flex flex-col">
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">Total Balance</p>
            <h1 className="text-4xl font-bold">${balance.toFixed(2)}</h1>
          </div>
          <button className="bg-blue-700 hover:bg-blue-600 p-3 rounded-full transition-colors">
            <Settings size={20} />
          </button>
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
          <button className="text-blue-600 text-sm font-medium hover:text-blue-700">See All</button>
        </div>

        <div className="space-y-3">
          {transactions.map(tx => {
            const Icon = tx.icon;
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
                    <p className="text-sm text-gray-500">{tx.date}</p>
                  </div>
                </div>
                <span className={`font-bold text-lg ${tx.type === 'received' ? 'text-green-600' : 'text-orange-600'}`}>
                  {tx.type === 'received' ? '+' : '-'}${tx.amount}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="flex-1 p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Transaction History</h1>
      <div className="space-y-3">
        {transactions.map(tx => {
          const Icon = tx.icon;
          return (
            <div key={tx.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${tx.type === 'received' ? 'bg-green-100' : 'bg-orange-100'}`}>
                  <Icon size={20} className={tx.type === 'received' ? 'text-green-600' : 'text-orange-600'} />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">
                    {tx.type === 'received' ? `From ${tx.from}` : `To ${tx.to}`}
                  </p>
                  <p className="text-sm text-gray-500">{tx.date}</p>
                </div>
              </div>
              <span className={`font-bold text-lg ${tx.type === 'received' ? 'text-green-600' : 'text-orange-600'}`}>
                {tx.type === 'received' ? '+' : '-'}${tx.amount}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderWallet = () => (
    <div className="flex-1 p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Wallet</h1>
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-3xl shadow-lg mb-6">
        <div className="mb-8">
          <p className="text-blue-100 text-sm mb-2">Available Balance</p>
          <h2 className="text-4xl font-bold">${balance.toFixed(2)}</h2>
        </div>
        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
          <p className="text-blue-100 text-xs mb-1">Wallet Address</p>
          <p className="font-mono text-sm break-all">0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb4</p>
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

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {activeTab === 'home' && renderHome()}
      {activeTab === 'wallet' && renderWallet()}
      {activeTab === 'history' && renderHistory()}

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
        </div>
      </nav>
    </div>
  );
}

export default App;
