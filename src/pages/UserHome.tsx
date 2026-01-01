export default function UserHome() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gray-100 px-4">

      <div className="bg-white rounded-2xl shadow-xl p-10 text-center max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome, {user.fullName} 🎉
        </h1>

        <p className="text-gray-500">
          You are successfully logged in.
        </p>
      </div>
    </div>
  );
}
