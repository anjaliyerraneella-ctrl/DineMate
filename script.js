// Restaurant Data

let restaurants = [

    {
        name: "Food Paradise",
        location: "Hyderabad",
        quality: 4.7,
        quantity: 4.5,
        rating: 4.8,
        price: 4.0
    },

    {
        name: "Spice Garden",
        location: "Hyderabad",
        quality: 4.5,
        quantity: 4.2,
        rating: 4.6,
        price: 4.5
    },

    {
        name: "Tasty Corner",
        location: "Hyderabad",
        quality: 4.2,
        quantity: 4.7,
        rating: 4.4,
        price: 4.8
    }

];


// Recommendation Function

function recommendRestaurants() {

    let location =
        document.getElementById("location").value;

    let foodPreference =
        document.getElementById("foodPreference").value;

    let pricePreference =
        document.getElementById("pricePreference").value;


    if (location === "") {

        alert("Please enter your location");

        return;
    }


    let results = restaurants.map(function (restaurant) {


        // Location Score

        let locationScore = 3;

        if (
            restaurant.location.toLowerCase()
            === location.toLowerCase()
        ) {

            locationScore = 5;

        }


        // Price Score

        let priceScore = restaurant.price;


        if (pricePreference === "Low") {

            priceScore = 5;

        }

        else if (pricePreference === "Medium") {

            priceScore = 4;

        }

        else {

            priceScore = 3;

        }


        // AI Recommendation Formula

        let finalScore =

            (restaurant.rating * 0.30) +

            (restaurant.quality * 0.25) +

            (restaurant.quantity * 0.15) +

            (priceScore * 0.15) +

            (locationScore * 0.15);


        return {

            ...restaurant,

            finalScore: finalScore.toFixed(2)

        };

    });


    // Sort restaurants

    results.sort(function (a, b) {

        return b.finalScore - a.finalScore;

    });


    displayResults(results);

}



// Display Results

function displayResults(results) {

    let container =
        document.getElementById("restaurantResults");


    container.innerHTML = "";


    results.forEach(function (restaurant, index) {


        let medal = "";

        if (index === 0) {

            medal = "🥇";

        }

        else if (index === 1) {

            medal = "🥈";

        }

        else {

            medal = "🥉";

        }


        container.innerHTML += `

            <div class="restaurant-card">

                <h3>
                    ${medal}
                    ${restaurant.name}
                </h3>

                <p>
                    📍 Location:
                    ${restaurant.location}
                </p>

                <p>
                    🥘 Quality:
                    ${restaurant.quality}/5
                </p>

                <p>
                    🍛 Quantity:
                    ${restaurant.quantity}/5
                </p>

                <p>
                    ⭐ Rating:
                    ${restaurant.rating}/5
                </p>

                <p>
                    💰 Price Score:
                    ${restaurant.price}/5
                </p>

                <p class="score">

                    AI Recommendation Score:
                    ${restaurant.finalScore}/5

                </p>

            </div>

        `;

    });

}



// Feedback Function

function submitFeedback() {

    let restaurant =
        document.getElementById("restaurantName").value;

    let quality =
        document.getElementById("quality").value;

    let quantity =
        document.getElementById("quantity").value;

    let rating =
        document.getElementById("rating").value;

    let comment =
        document.getElementById("comment").value;


    if (restaurant === "" || comment === "") {

        alert("Please enter restaurant name and feedback.");

        return;

    }


    // Calculate Feedback Score

    let feedbackScore =

        (Number(quality) * 0.40) +

        (Number(quantity) * 0.20) +

        (Number(rating) * 0.40);


    document.getElementById("feedbackMessage").innerHTML =

        `

        ✅ Feedback submitted successfully! <br><br>

        Restaurant: ${restaurant} <br>

        Quality: ${quality}/5 <br>

        Quantity: ${quantity}/5 <br>

        Rating: ${rating}/5 <br>

        Feedback Score:
        ${feedbackScore.toFixed(2)}/5 <br>

        Comment:
        ${comment}

        `;

}