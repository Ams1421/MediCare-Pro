export default function WelcomeBanner() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-lg">
      <h1 className="text-3xl font-bold">
        Welcome Back 👋
      </h1>

      <p className="mt-2 text-blue-100">
        Here's what's happening in your hospital today.
      </p>
    </div>
  );
}