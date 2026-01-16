export default function Footer() {
  const scrollTotop = () => {
    const el = document.getElementById("nav-id");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div
      id="footer-id"
      className="min-h-screen flex justify-center items-center"
    >
      <button
        onClick={scrollTotop}
        className="px-4 py-4 bg-black text-white rounded-lg cursor-pointer "
      >
        scroll to top
      </button>
    </div>
  );
}
