// Privacy.jsx
export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-slate-700">
      <h1 className="text-3xl font-bold text-emerald-700 mb-6">
        Privacy Policy
      </h1>
      <p className="mb-4">
        Your privacy is important to us. This policy explains how we collect,
        use, and protect your information.
      </p>
      <h2 className="text-xl font-semibold mt-6 mb-2">1. Data Collection</h2>
      <p className="mb-4">
        We collect minimal information necessary to operate the app, such as
        usage logs or uploaded images for processing purposes.
      </p>
      <h2 className="text-xl font-semibold mt-6 mb-2">2. Data Usage</h2>
      <p className="mb-4">
        Your data is used solely to provide you with the features of Image
        Studio. We do not sell or share your data with third parties.
      </p>
      <h2 className="text-xl font-semibold mt-6 mb-2">3. Security</h2>
      <p>
        We implement standard security measures to protect your data. However,
        no method of transmission over the internet is 100% secure.
      </p>
    </div>
  );
}
