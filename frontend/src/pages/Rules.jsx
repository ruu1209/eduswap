import React from "react";

const rules = [
  ["VIT email only", "Only accounts registered with @vitstudent.ac.in are allowed. Any other email is rejected during registration."],
  ["No online payments", "EduSwap never handles money. Prices listed on the platform are reference only. All payments happen offline, in person."],
  ["Meet on campus", "Always meet buyers/sellers on the VIT campus, in public, well-lit locations. Never share your hostel room location with strangers."],
  ["Honesty in listings", "Describe the item condition truthfully. Misleading listings will be removed and accounts may be banned."],
  ["No prohibited items", "Do not list alcohol, drugs, weapons, exam papers, copyrighted material or anything that violates institute policy or law."],
  ["Respect privacy", "Don't share another student's personal information without their consent."],
  ["Report misuse", "If you see a suspicious listing or user, hit the Report button. Admins will investigate."],
  ["Use your own account", "Accounts are non-transferable. One person, one account."],
];

const Rules = () => (
  <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12" data-testid="rules-page">
    <h1 className="text-2xl font-semibold text-[#1a1a1a] mb-2">Rules</h1>
    <p className="text-gray-500 mb-8">
      By using EduSwap you agree to these rules. They keep the platform trusted and useful for everyone.
    </p>

    <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 mb-8">
      <p className="text-sm font-medium text-amber-800">EduSwap is offline-payments only.</p>
      <p className="text-sm text-amber-700 mt-1">We are not a payment processor. All transactions happen between you and the other student, in person.</p>
    </div>

    <ol className="space-y-4">
      {rules.map(([t, d], i) => (
        <li key={t} className="flex gap-3">
          <span className="text-sm font-medium text-gray-400 mt-0.5 w-5 shrink-0">{i + 1}.</span>
          <div>
            <p className="text-sm font-medium text-[#1a1a1a]">{t}</p>
            <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

export default Rules;
