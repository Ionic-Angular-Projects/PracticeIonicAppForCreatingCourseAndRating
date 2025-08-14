const courseInput = document.querySelector("#nameInput");
const ratingInput = document.querySelector("#rateInput");
const btnCreate = document.querySelector("#btnAdd");
const courseList = document.querySelector("#courseList");

const clear = () => {
    courseInput.value = '';
    ratingInput.value = '';
};

btnCreate.addEventListener('click', async () => {
    const enteredCourse = courseInput.value;
    const enteredRating = ratingInput.value;

    if (enteredCourse.trim().length <= 0 || enteredRating.trim().length <= 0 || +enteredRating < 0 || +enteredRating > 5) {
        const alert = document.createElement('ion-alert');
        alert.header = 'Invalid Input';
        alert.message = 'Please enter a valid course name and rating (greater than 0).';
        alert.buttons = ['OK'];

        document.body.appendChild(alert);
        await alert.present();
        return;
    }

    const newItem = document.createElement('ion-item');
    newItem.textContent = `${enteredCourse}: ${enteredRating}/5`;
    courseList.appendChild(newItem);

    clear();
});
