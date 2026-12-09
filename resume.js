/** NOTE: Finds button and declares a variable that
 * cannot be changed. Sets 'darkMode' variable to false,
 * then checks that the button has been clicked w/
 * the event listener. With each click, the darkMode
 * variable previously set to False will switch to True,
 * and back to False if clicked again (as shown by the
 * expression 'darkMode = !darkMode' using the ! [not]
 * operator.
 * 
 * If darkMode is true, it changes the background color
 * of the container to black. If darkMode is false, it
 * changes the background color back to white. Therefore,
 * the user should be able to change the background color
 * back and forth at will every time the button is clicked.
 * 
 * This functionality modifies the DOM via changing
 * button text and changes the styling of page elements
 * via changing the background color with JS. */
const button = document.getElementById("darkModeButton");
var darkMode = false;

button.addEventListener("click", function() {
    darkMode = !darkMode;

    if (darkMode) {
        document.getElementById("container").style.backgroundColor = "black";
        button.textContent = "Dark Mode Enabled!";

    } else {
        document.getElementById("container").style.backgroundColor = "white";
        button.textContent = "Dark Mode Button";
    }
});

/** Contact Form JS Code:
 * First finds the contact form and stores it in a JS
 * variable called 'contactForm' (if one exists). An
 * event listener is added for when the contact form
 * is submitted, and in turn the page is prevented from
 * refreshing using 'event.preventDefault()' as described
 * in MDN Documentation here:
 * https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
 * 
 * The "form feedback" attr is collected by using the '.getElementById()'
 * method. If any aspect of the contact form is invalid (aka,
 * does not fit the 'required' attr on each contact form
 * part), an error message is returned. Otherwise, a message
 * telling the user has submitted the form successfully appears.
 * MDN Documentation explaining the '.checkValidity()' function here:
 * https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/checkValidity
 */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault()

        const feedback = document.getElementById("formFeedback");

        if (!contactForm.checkValidity()) {
            feedback.textContent = "Invalid input(s)";
        } else {
            feedback.textContent = "Form submitted successfully!";
            contactForm.requestFullscreen();
        }
    });
}
