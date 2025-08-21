"use strict";
function usersReviews(review) {
    if (!review) {
        console.log("Deixe sua review");
    }
    else {
        console.log(`Nota enviada = ${review}`);
    }
}
usersReviews(false);
usersReviews(1);
usersReviews(2);
usersReviews(3);
usersReviews(4);
usersReviews(5);
