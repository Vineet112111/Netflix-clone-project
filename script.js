
// function start(){
//     document.querySelectorAll('.plus').forEach(element => {
//     element.addEventListener('click',answer(),false)
// });
// }

// function answer(){
//     document.querySelectorAll(".answer").forEach(
//         element.style.display="block");
// }

// window.addEventListener("load",start,false);

 <script>
        // Get all question elements
        const questions = document.querySelectorAll('.question');

        // Add click event listener to each question
        questions.forEach(question => {
            question.addEventListener('click', () => {
                // Find the corresponding answer element
                const answer = question.nextElementSibling;
                const plusIcon = question.querySelector('.plus');
                
                // Toggle the answer visibility
                if (answer.classList.contains('open')) {
                    // Close the answer
                    answer.classList.remove('open');
                    plusIcon.classList.remove('rotated');
                } else {
                    // Close all other answers first (optional - for accordion behavior)
                    document.querySelectorAll('.answer.open').forEach(openAnswer => {
                        openAnswer.classList.remove('open');
                    });
                    document.querySelectorAll('.plus.rotated').forEach(rotatedIcon => {
                        rotatedIcon.classList.remove('rotated');
                    });
                    
                    // Open this answer
                    answer.classList.add('open');
                    plusIcon.classList.add('rotated');
                }
            });
        });

        // Optional: Close answer when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.ques')) {
                document.querySelectorAll('.answer.open').forEach(answer => {
                    answer.classList.remove('open');
                });
                document.querySelectorAll('.plus.rotated').forEach(icon => {
                    icon.classList.remove('rotated');
                });
            }
        });
    </script>