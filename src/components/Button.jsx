const LogoutButton = ({ onLogout }) => {

  return (
    <button
      onClick={onLogout}
      className="border px-4 py-2  rounded m-4 block mx-auto hover:bg-gray-500 cursor-pointer font-medium"
    >
      Logout
    </button>
  );
};

export default LogoutButton;