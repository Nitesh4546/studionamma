let video = document.querySelector(".motion-video");
let page1 = document.querySelector(".page1");
let page2 = document.querySelector(".page2");
let page3 = document.querySelector(".page3");
let page4 = document.querySelector(".page4");
let foll = document.querySelector(".foll");
let play = document.querySelector(".play");//playground 
let port = document.querySelector(".oprt");

// Menu & Layer elements
let layer = document.querySelector(".layer");
let menu = document.querySelector(".menu");
let menuBtn = document.querySelector(".menu-btn");
let menuLayer = document.querySelector(".menu-layer");
let f = 0;

let talk = document.querySelector(".talk");
let layer2 = document.querySelector(".layer2");
let fg = 1;




// dots is a parameter which has attributes like x,y for coordinates of cursor
page1.addEventListener("mousemove", (dots) => {
    video.style.display = "block";
    video.style.top = (dots.y + 15) + "px";
    video.style.left = (dots.x + 25) + "px";
})
page1.addEventListener("mouseleave", () => {
    video.style.display = "none";
})
page2.addEventListener("mousemove", (dots) => {
    foll.style.display = "flex";
    foll.style.top = dots.y + 25 + "px"
    foll.innerHTML = "<p>PORTFOLIO</P>"
    foll.style.left = dots.x + 5 + "px"
})
page2.addEventListener("mouseleave", () => {
    foll.style.display = "none";
})
page3.addEventListener("mousemove", (dots) => {
    foll.style.display = "flex";
    foll.style.top = dots.y + 25 + "px"
    foll.style.left = dots.x + 5 + "px"
})
page3.addEventListener("mouseleave", () => {
    foll.style.display = "none";
})

page4.addEventListener("mousemove", (dots) => {
    foll.style.display = "flex";
    foll.style.top = dots.y + 25 + "px"
    foll.style.left = dots.x + 5 + "px"
})
page4.addEventListener("mouseleave", () => {
    foll.style.display = "none";
})

play.addEventListener("mouseenter", () => {
    foll.style.transition = "all ease 0.3s";
    foll.style.transform = "rotate(-25deg)";

    foll.style.height = "auto";
    foll.style.transition = "all ease 0.3s";
    foll.style.color = "white";
    foll.style.fontSize = "30px";
    // foll.style.display = "flex";
    // foll.style.alignItems = "center";
    // foll.style.justifyContent = "center";
    foll.innerHTML = "<p>PORTFOLIO</p>"
    foll.style.padding = "10px";

    foll.style.width = "auto";
    foll.style.color = "white";
    foll.style.transition = "all ease 0.3s";
    foll.style.borderRadius = "6px";
    play.style.display = "block";
})
play.addEventListener("mouseleave", () => {

    // play.style.display = "none";
    foll.style.transform = "rotate(25deg)";

    foll.style.height = "15px";
    foll.style.padding = "0px";
    foll.style.width = "15px";
    foll.style.color = "#0000ff";
    foll.style.borderRadius = "15px";
    foll.style.transition = "all ease 0.3s";
})

let card1 = document.querySelector(".card1");//metra
let card2 = document.querySelector(".card2");//chance
let card3 = document.querySelector(".card3");//silvr
let card4 = document.querySelector(".card4");//intramuros
let cover1 = document.querySelector(".card1 .cover");
card1.addEventListener("mouseenter", () => {
    cover1.style.backgroundColor = "#49494a96";
    cover1.style.backdropFilter = "blur(20px)";

    foll.style.transition = "all ease 0.3s";
    foll.style.transform = "rotate(-25deg)";

    foll.style.height = "auto";
    foll.style.transition = "all ease 0.3s";
    foll.style.color = "white";
    foll.style.fontSize = "30px";
    foll.innerHTML = "<p>METRA</p>"
    foll.style.width = "auto";
    foll.style.padding = "10px";
    foll.style.color = "white";
    foll.style.transition = "all ease 0.3s";
    foll.style.borderRadius = "6px";
    play.style.display = "block";
})
card1.addEventListener("mouseleave", () => {
    cover1.style.backgroundColor = "transparent";
    cover1.style.backdropFilter = "none";
    foll.style.transform = "rotate(25deg)";

    foll.style.height = "15px";
    foll.style.padding = "0px";

    foll.style.width = "15px";
    foll.style.color = "#0000ff";
    foll.style.borderRadius = "15px";
    foll.style.transition = "all ease 0.3s";
})

let cover2 = document.querySelector(".card2 .cover");
card2.addEventListener("mouseenter", () => {
    cover2.style.backgroundColor = "#49494a96";
    cover2.style.backdropFilter = "blur(20px)";

    foll.style.transition = "all ease 0.3s";
    foll.style.transform = "rotate(-25deg)";

    foll.style.height = "auto";
    foll.style.transition = "all ease 0.3s";
    foll.style.color = "white";
    foll.style.fontSize = "30px";
    foll.innerHTML = "<p>CHANCE</p>"
    foll.style.padding = "10px";

    foll.style.width = "auto";
    foll.style.color = "white";
    foll.style.transition = "all ease 0.3s";
    foll.style.borderRadius = "6px";
    play.style.display = "block";
})
card2.addEventListener("mouseleave", () => {
    cover2.style.backgroundColor = "transparent";
    cover2.style.backdropFilter = "none";

    foll.style.transform = "rotate(25deg)";
    foll.style.padding = "0px";

    foll.style.height = "15px";
    foll.style.width = "15px";
    foll.style.color = "#0000ff";
    foll.style.borderRadius = "15px";
    foll.style.transition = "all ease 0.3s";
})

let cover3 = document.querySelector(".card3 .cover");
card3.addEventListener("mouseenter", () => {
    cover3.style.backgroundColor = "#49494a96";
    cover3.style.backdropFilter = "blur(20px)";

    foll.style.transition = "all ease 0.3s";
    foll.style.transform = "rotate(-25deg)";

    foll.style.height = "auto";
    foll.style.transition = "all ease 0.3s";
    foll.style.color = "white";
    foll.style.fontSize = "30px";
    foll.innerHTML = "<p>SILVR</p>"
    foll.style.padding = "10px";

    foll.style.width = "auto";
    foll.style.color = "white";
    foll.style.transition = "all ease 0.3s";
    foll.style.borderRadius = "6px";
    play.style.display = "block";
})
card3.addEventListener("mouseleave", () => {
    cover3.style.backgroundColor = "transparent";
    cover3.style.backdropFilter = "none";

    foll.style.transform = "rotate(25deg)";
    foll.style.padding = "0px";

    foll.style.height = "15px";
    foll.style.width = "15px";
    foll.style.color = "#0000ff";
    foll.style.borderRadius = "15px";
    foll.style.transition = "all ease 0.3s";
})

let cover4 = document.querySelector(".card4 .cover");
card4.addEventListener("mouseenter", () => {
    cover4.style.backgroundColor = "#49494a96";
    cover4.style.backdropFilter = "blur(20px)";
    foll.style.transition = "all ease 0.3s";
    foll.style.transform = "rotate(-25deg)";

    foll.style.height = "auto";
    foll.style.transition = "all ease 0.3s";
    foll.style.color = "white";
    foll.style.fontSize = "30px";
    foll.innerHTML = "<p>INTRAMUROS</p>"
    foll.style.padding = "10px";
    foll.style.width = "auto";
    foll.style.color = "white";
    foll.style.transition = "all ease 0.3s";
    foll.style.borderRadius = "6px";
    play.style.display = "block";
})
card4.addEventListener("mouseleave", () => {
    cover4.style.backgroundColor = "transparent";
    cover4.style.backdropFilter = "none";

    foll.style.transform = "rotate(25deg)";
    foll.style.padding = "0px";

    foll.style.height = "15px";
    foll.style.width = "15px";
    foll.style.color = "#0000ff";
    foll.style.borderRadius = "15px";
    foll.style.transition = "all ease 0.3s";
})


let title = document.querySelector(".title");

// Menu Open/Close click handler
if (menuBtn) {
    menuBtn.addEventListener("click", function () {
        if (f == 0) {
            f = 1;
            layer.style.top = "-150%";
            layer.style.transform = "rotate(35deg)";
            setTimeout(() => { menu.innerHTML = "CLOSE"; }, 1000);

            setTimeout(() => {
                menuLayer.style.visibility = "visible";
                menuLayer.style.opacity = "1";

                let menuItems = document.querySelectorAll(".menu-layer h1, .menu-layer h2");
                menuItems.forEach((item, index) => {
                    item.style.animation = "none";
                    item.style.transform = "translateY(100%)";
                    item.style.opacity = "0";
                    item.style.filter = "";
                    item.style.transformOrigin = "";
                    void item.offsetWidth;
                    setTimeout(() => {
                        item.style.animation = "";
                        item.style.transform = "";
                        item.style.opacity = "";
                        item.classList.add("active");
                    }, index * 150);
                });
            }, 800);

        } else {
            f = 0;
            let menuItems = document.querySelectorAll(".menu-layer h1, .menu-layer h2");

            menuItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.transformOrigin = "center center";
                    item.style.transition = "transform 1.2s cubic-bezier(0.4, 0, 1, 1), opacity 1.2s ease, filter 1.2s ease";
                    item.style.transform = "scale(5) rotate(-25deg)";
                    item.style.opacity = "0";
                    item.style.filter = "blur(30px)";
                }, index * 150);
            });

            setTimeout(() => {
                layer.style.top = "-500%";
                layer.style.transform = "rotate(-45deg)";
            }, 900);

            setTimeout(() => {
                menuLayer.style.visibility = "hidden";

                menuItems.forEach(item => {
                    item.style.transition = "";
                    item.style.transform = "translateY(100%)";
                    item.style.opacity = "0";
                    item.style.filter = "";
                    item.style.animation = "none";
                    item.style.transformOrigin = "";
                    item.classList.remove("active");
                });
            }, 1400);

            setTimeout(() => { menu.innerHTML = "OPEN"; }, 1400);
        }
    });
}

// Close menu when clicking links
document.querySelectorAll(".menu-layer a").forEach(link => {
    link.addEventListener("click", () => {
        if (f == 1 && menuBtn) {
            menuBtn.click();
        }
    });
});

// Let's Talk toggle handler
if (talk && layer2) {
    talk.addEventListener("click", () => {
        if (fg == 1) {
            layer2.style.top = "0%";
            layer2.style.transition = "top 1s ease";
            fg = 0;
        } else {
            layer2.style.top = "-100%";
            layer2.style.transition = "top 1s ease";
            fg = 1;
        }
    });
}

// Title scroll reveal animation
window.addEventListener("scroll", () => {
    let titleSection = document.querySelector(".title");
    let titleH1 = document.querySelector(".title h1");
    if (!titleSection || !titleH1) return;

    let rect = titleSection.getBoundingClientRect();
    let viewportHeight = window.innerHeight;

    // Entry defines how much of the section is visible in the viewport
    let entry = viewportHeight - rect.top;

    if (entry > 0) {
        // Progress runs from 0 (starts entering viewport) to 1 (reaches bottom of viewport)
        let progress = entry / rect.height;
        progress = Math.max(0, Math.min(1, progress));

        // Scale and translateY parallax values
        let scaleVal = progress;
        let translateYVal = (1 - progress) * 50; // slides up as it grows
        let opacityVal = progress;

        titleH1.style.transform = `scale(${scaleVal}) translateY(${translateYVal}px)`;
        titleH1.style.opacity = opacityVal;
    } else {
        titleH1.style.transform = "scale(0) translateY(50px)";
        titleH1.style.opacity = 0;
    }
});

