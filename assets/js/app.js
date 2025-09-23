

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