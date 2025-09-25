

let threeCardHtmlCode = "";

for (let number = 1; number <= 6; number++) {
    let cardHtmlCode = `<div class="col-lg-4 col-md-6">
                    <div class="pink-background text-start">
                        <div class="icons-container">
                            <i class="fa-solid fa-graduation-cap to-red"></i>
                        </div>
                        <h1 class="fs-4">Affordable and Accessible Education</h1>
                        <p>
                            Access high-quality courses at a low cost, removing financial barriers to valuable learning.
                            Our
                            platform offers a variety of subjects and skills to empower your educational journey without
                            heavy
                            expenses.
                        </p>
                    </div>
                </div>`

    threeCardHtmlCode += cardHtmlCode;
}


document.getElementById("beneficial-row").innerHTML = threeCardHtmlCode;


/*let sentence = ""

let food = ["rice", "chicken", "pizza", "beans"];
food.forEach(function(meal){
    sentence += `i want to eat ${meal} <br>`
})
document.getElementById("beneficial-row").innerHTML = sentence;*/

let coursesHtmlColumns = "";
let courses = [
    {
        title : "Software Engineering", 
        desc: "learn software development",
        img : "Software_Engineering_nae6bb.webp"
    }, 
    {
        title : "Data Analytics", 
        desc : "learn how to analize data to make informed decisions",
        img : "Data_Analytics_htbvzn.webp"
    }, 
    {
        title : "Digital Marketing", 
        desc: "learn seo, sem, content creation and copy writing",
        img : "product_bgprz3.webp"
    }, 
    {
        title : "UI/UX", 
        desc: "learn how to build wireframes and muckup for your applications",
        img : "UIux-min_qmqsro.webp"
    }, 
];
courses.forEach(function (course) {
    coursesHtmlColumns += `<div class="col-lg-4 col-md-6">
                    <div class="card">
                        <img src="./assets/images/${course.img}" class="card-img-top" alt="...">
                        <div class="card-body text-start">
                            <h5 class="card-title">${course.title}</h5>
                            <p class="card-text">
                                ${course.desc}
                            </p>
                            <a href="#" class="btn text-danger p-0">
                                learn more &gt;
                            </a>
                        </div>
                    </div>
                </div>`
})
document.getElementById("courses-row").innerHTML = coursesHtmlColumns;