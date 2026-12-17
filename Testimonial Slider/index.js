const testimonials = [
  {
    name: "Cherise G",
    photoUrl:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    text: " If you are a business owner, and you don't have Apple in your toolkit just yet, I highly recommend that you check it out.",
  },
  {
    name: "Rosetta Q",
    photoUrl:
      "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    text: " Apple makes me more productive and gets the job done in a fraction of the time. I'm glad I found Apple.",
  },
  {
    name: "Leio M",
    photoUrl:
      "https://plus.unsplash.com/premium_photo-1742275405122-33dcb6fded93?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    text: " I have been using Apple for over a year now and I love it! I can't imagine life without it. It's so easy to use, and the customer service is great.",
  },
];

const imgEl = document.querySelector("img");
const textEl = document.querySelector(".text");
const usernameEl = document.querySelector(".username");

let idx = 0;

updateTestimonial();

function updateTestimonial() {
  const { name, photoUrl, text } = testimonials[idx];
  imgEl.src = photoUrl;
  textEl.innerText = text;
  usernameEl.innerText = name;
  idx++;
  if (idx === testimonials.length) {
    idx = 0;
  }
  setTimeout(() => {
    updateTestimonial();
  }, 8000);
}
