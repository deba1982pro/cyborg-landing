/* ==========================
   CURSOR GLOW
========================== */

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

/* ==========================
   FLOATING PARTICLES
========================== */

const particleContainer = document.getElementById("particles");

for (let i = 0; i < 80; i++) {
    const particle = document.createElement("span");

    particle.style.position = "absolute";
    particle.style.width = Math.random() * 4 + 2 + "px";
    particle.style.height = particle.style.width;
    particle.style.background = "rgba(0,247,255,.7)";
    particle.style.borderRadius = "50%";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";

    particle.style.animation = `
    float ${5 + Math.random() * 10}s linear infinite`;

    particleContainer.appendChild(particle);
}

const style = document.createElement("style");

style.innerHTML = `
@keyframes float{
0%{
transform:translateY(0);
opacity:0;
}
50%{
opacity:1;
}
100%{
transform:translateY(-150px);
opacity:0;
}
}
`;

document.head.appendChild(style);

/* ==========================
   SCROLL REVEALS
========================== */

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.15
});

document.querySelectorAll(".reveal").forEach(item=>{
    observer.observe(item);
});

/* ==========================
   COUNTERS
========================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;
            const target = +counter.dataset.target;

            let count = 0;

            const update = () => {

                count += target / 100;

                if(count < target){

                    if(target === 9999){
                        counter.innerText =
                        (count/100).toFixed(2) + "%";
                    }else{
                        counter.innerText =
                        Math.floor(count).toLocaleString();
                    }

                    requestAnimationFrame(update);

                }else{

                    if(target === 10000000)
                        counter.innerText = "10M+";

                    else if(target === 500000)
                        counter.innerText = "500K+";

                    else if(target === 9999)
                        counter.innerText = "99.99%";

                    else
                        counter.innerText = target;
                }
            };

            update();

            counterObserver.unobserve(counter);
        }
    });

});

counters.forEach(counter=>{
    counterObserver.observe(counter);
});

/* ==========================
   TESTIMONIAL SLIDER
========================== */

const testimonials =
document.querySelectorAll(".testimonial");

let current = 0;

function showSlide(index){

    testimonials.forEach(item =>
        item.classList.remove("active")
    );

    testimonials[index].classList.add("active");
}

setInterval(()=>{

    current++;

    if(current >= testimonials.length){
        current = 0;
    }

    showSlide(current);

},4000);