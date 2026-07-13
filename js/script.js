// ===============================
// STICKY NAVBAR
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("sticky");

    }else{

        header.classList.remove("sticky");

    }

});


// ===============================
// ACTIVE MENU
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


// ===============================
// SMOOTH FADE UP
// ===============================

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

document.querySelectorAll(".card,.product-card,.timeline-item,.mission .item,.about-image,.about-text,.vision-box")
.forEach(el=>observer.observe(el));


// ===============================
// COUNTER
// ===============================

const counters = document.querySelectorAll(".about-info h3");

let started = false;

window.addEventListener("scroll",()=>{

    const section = document.querySelector(".about-info");

    if(!section) return;

    if(window.scrollY > section.offsetTop-500 && !started){

        started = true;

        counters.forEach(counter=>{

            const target = parseInt(counter.innerText);

            if(isNaN(target)) return;

            let count = 0;

            const speed = target/60;

            const update = ()=>{

                count += speed;

                if(count < target){

                    counter.innerText = Math.floor(count)+"+";

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = target+"+";

                }

            }

            update();

        });

    }

});


// ===============================
// BACK TO TOP
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.classList.add("showTop");

    }else{

        topBtn.classList.remove("showTop");

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

// ===============================
// MOBILE MENU
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");
        navbar.classList.toggle("active");

    });

    document.querySelectorAll("#navbar a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");
            menuToggle.classList.remove("active");

        });

    });

}