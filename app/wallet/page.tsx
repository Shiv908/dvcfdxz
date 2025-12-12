'use client';

import { useAppSelector } from '@/lib/hooks';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, CreditCard, ArrowDownLeft, ArrowUpRight, ChevronRight } from 'lucide-react';

export default function WalletPage() {
  const { balance, transactions, paymentMethods } = useAppSelector((state) => state.wallet);

  return (
    <div className="container mx-auto max-w-md p-4 space-y-6 pb-20">
      <h1 className="text-2xl font-bold tracking-tight">Wallet</h1>

      {/* Balance Card */}
      <Card className="bg-gray-900 text-white border-none dark:bg-gray-800">
        <CardContent className="pt-6 space-y-6">
          <div className="space-y-1">
            <div className="text-sm text-gray-400">Total Balance</div>
            <div className="text-4xl font-bold">${balance.toFixed(2)}</div>
          </div>
          
          <div className="flex gap-3">
             <Button className="flex-1 bg-white text-black hover:bg-gray-200 border-none" size="sm">
               <Plus className="w-4 h-4 mr-2" /> Top Up
             </Button>
             <Button className="flex-1 bg-gray-800 text-white border border-gray-700 hover:bg-gray-700" size="sm">
               <ArrowUpRight className="w-4 h-4 mr-2" /> Withdraw
             </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Payment Methods</h2>
          <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400">Add New</Button>
        </div>
        
        {paymentMethods.map((pm) => (
          <Card key={pm.id} className="flex items-center p-4 gap-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </div>
            <div className="flex-1">
              <div className="font-medium flex items-center gap-2">
                {pm.label}
                {pm.isDefault && (
                  <span className="text-[10px] bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-gray-700 dark:text-gray-300 font-medium">DEFAULT</span>
                )}
              </div>
              <div className="text-xs text-gray-500 capitalize">{pm.type}</div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <Button variant="ghost" size="sm">See All</Button>
        </div>
        
        <div className="space-y-2">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  tx.amount > 0 
                    ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                }`}>
                  {tx.amount > 0 ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </div>
                <div>
                  <div className="text-sm font-medium">{tx.description}</div>
                  <div className="text-xs text-gray-500">{new Date(tx.date).toLocaleDateString()}</div>
                </div>
              </div>
              <div className={`text-sm font-bold ${
                tx.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-gray-100'
              }`}>
                {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
