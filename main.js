const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () =>{
    sidebar.classList.toggle("hide")
});
const users = [
    {
        id:1,
        engName:"Sok Dara",
        khName:"សុខ ដារ៉ា",
        gender:"Male",
        check_in:"7:30 AM",
        check_out: "4:50 PM",
        total_hours: "7:20 min"
    },
    {
        id:2,
        engName:"Chan Piseth",
        khName:"ចាន់ ពិសិដ្ឋ",
        gender:"Male",
        check_in:"7:30 AM",
        check_out: "4:50 PM",
        total_hours: "7:20 min"
    },
    {
        id:3,
        engName:"Srey Leak",
        khName:"ស្រី ល័ក្ខ",
        gender:"Female",
        check_in:"7:30 AM",
        check_out: "4:50 PM",
        total_hours: "7:20 min"
    },
    {
        id:4,
        engName:"Kim Long",
        khName:"គឹម ឡុង",
        gender:"Male",
        check_in:"7:30 AM",
        check_out: "4:50 PM",
        total_hours: "7:20 min"
    },
    {
        id:5,
        engName:"Nary",
        khName:"ណារី",
        gender:"Female",
        check_in:"7:30 AM",
        check_out: "4:50 PM",
        total_hours: "7:20 min"
    }
];
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");

function displayUsers(userList){
    tableBody.innerHTML = "";
    userList.forEach(user=>{
        tableBody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.engName}</td>
                <td>${user.khName}</td>
                <td>${user.gender}</td>
                <td>${user.check_in}</td>
                <td>${user.check_out}</td>
                <td>${user.total_hours}</td>
            </tr>
        `;
    });
}
displayUsers(users);


searchInput.addEventListener("keyup", function() {
    const keyword = this.value.toLowerCase();

    const result = users.filter(user =>
        user.engName.toLowerCase().includes(keyword) ||
        user.khName.includes(keyword)
    );
    displayUsers(result)
});


