const courses = [
    {
        name: "javaScript",
        price: 1000,
        rating: 4.55,
        isAvailable: false,
        languages: ["Malayalam", "English"],
        mentor: { name: "Anand", contact: "4544-545454"}
    },
    {
        name: "java",
        price: 700,
        rating: 4.85,
        isAvailable: false,
        languages: ["Malayalam", "English"],
        mentor: { name: "Anand", contact: "4544-545454"}
    },
    {
        name: "python",
        price: 1000,
        rating: 4.55,
        isAvailable: false,
        languages: ["Malayalam", "English"],
        mentor: { name: "Anand", contact: "4544-545454"}
    },
    {
        name: "dart",
        price: 500,
        rating: 4.05,
        isAvailable: false,
        languages: ["Malayalam", "English"],
        mentor: { name: "Anand", contact: "4544-545454"}
    },
    {
        name: "c++",
        price: 800,
        rating: 4.35,
        isAvailable: false,
        languages: ["Malayalam", "English"],
        mentor: { name: "Anand", contact: "4544-545454"}
    },
    {
        name: "ai",
        price: 100,
        rating: 4.85,
        isAvailable: false,
        languages: ["Malayalam", "English"],
        mentor: { name: "Anand", contact: "4544-545454"}
    }
];

const formatName = name => name.charAt(0).toUpperCase() + name.slice(1);

function displayCourses(courses){
    const courseContainer = document.getElementById("course-container");
    courseContainer.innerHTML = "";
    courses.forEach((course) => {
    const courseUI = `<div class="course-card">
            <h3>${formatName(course.name)}</h3>
            <p>Price: ${course.price}</p>
            <p>Rating: ${Math.round(course.rating*10)/10}</p>
            <p>Available Languages: ${course.languages}</p>
            <p>Instructor : ${formatName(course.mentor.name)}</p>
            <p>Contact: ${course.mentor.contact}</p>
        </div>`;
        courseContainer.innerHTML += courseUI;
        })
    
}

function findTopRatedCourse(courses){
    const top = courses.reduce((topCourse, course)=>{
        return topCourse.rating > course.rating ? topCourse : course;
    });
    return top;
}

function displayTopRatedCourse(courses){
    const topRatedCourse = findTopRatedCourse(courses);
    const courseUI = `<div class="course-card">
            <h3>${formatName(topRatedCourse.name)}</h3>
            <p>Price: ${topRatedCourse.price}</p>
            <p>Rating: ${Math.round(topRatedCourse.rating*10)/10}</p>
            <p>Available Languages: ${topRatedCourse.languages}</p>
            <p>Instructor : ${formatName(topRatedCourse.mentor.name)}</p>
            <p>Contact: ${topRatedCourse.mentor.contact}</p>
        </div>`;

    const topCourseContainer = document.getElementById("top-course-container");
    topCourseContainer.innerHTML = courseUI;
}

const displayCourseCount = (courses) => {
    const countContainer = document.getElementById("course-count");
    countContainer.innerHTML = `${courses.length} Courses`;
}

function getSearchResult(courses, query) {
    const result = courses.filter((item) => {
        return item.name.includes(query)
    })
    console.log(result);
    displayCourses(result);
    displayCourseCount(result);
}

function initPage(){
    displayCourseCount(courses);
    displayCourses(courses);
    displayTopRatedCourse(courses);
    const searchInput = document.querySelector("#search");
    searchInput.addEventListener("input", (event) => {
        getSearchResult(courses, event.target.value);
    })
}

initPage();

