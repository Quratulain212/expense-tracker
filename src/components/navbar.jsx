import { signOut, auth } from "../firebase";

const Navbar = () => {
  return (
    <nav>
      <h1>Expense Tracker</h1>
      {auth.currentUser && (
        <button onClick={() => signOut(auth)}>Logout</button>
      )}
    </nav>
  );
};

export default Navbar;