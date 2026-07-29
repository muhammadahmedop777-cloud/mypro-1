function Home({ setIsLoggedIn }) {
  return (
    <>
      <h1>Welcome</h1>

      <button onClick={() => setIsLoggedIn(false)}>
        Logout
      </button>
    </>
  );
}

export default Home;