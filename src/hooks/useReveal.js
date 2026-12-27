import { useEffect } from "react";

// স্ক্রল-প্রগতির লাল রেখা + স্ক্রল করলে অংশগুলো ধীরে ফুটে ওঠা
export default function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ১) স্ক্রল-প্রগতির রেখা
    const bar = document.getElementById("scroll-progress");
    const onScroll = () => {
      if (!bar) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (reduce) return () => window.removeEventListener("scroll", onScroll);

    // ২) ফুটে ওঠা: প্রতিটা সেকশনের কনটেইনারের সরাসরি সন্তানগুলো
    const targets = document.querySelectorAll("main .mx-auto > *, #why .grid > *");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // পর্দায় এলে, বা আগেই স্ক্রল করে পেরিয়ে এলে দেখাও
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            const el = entry.target;
            el.classList.add("is-in");
            io.unobserve(el);
            // অ্যানিমেশন শেষে ক্লাস সরিয়ে দিই, যাতে হোভারের নিজস্ব ট্রানজিশন ঠিক চলে
            const delay = parseInt(el.style.getPropertyValue("--d") || "0", 10);
            setTimeout(() => el.classList.remove("reveal", "is-in"), delay + 1100);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    targets.forEach((el) => {
      if (el.closest("main > section:first-child")) return; // হিরো বাদ
      const i = Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty("--d", `${Math.min(i, 4) * 90}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}