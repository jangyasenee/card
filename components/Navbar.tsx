export default function Navbar() {
  const scrollTobottom = () => {
    const el = document.getElementById("footer-id");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div id="nav-id" className="min-h-screen flex justify-center items-center">
      <button
        onClick={scrollTobottom}
        className="px-4 py-4 bg-black text-white rounded-lg cursor-pointer"
      >
        scroll to bottom
      </button>
    </div>
  );
}
