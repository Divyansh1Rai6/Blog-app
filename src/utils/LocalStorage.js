
export const getUsers = () => {
    return JSON.parse(localStorage.getItem("Users")) || []
}
export const saveUsers = (user) => {
    const users = getUsers()
    users.push(user)
    localStorage.setItem("users", JSON.stringify(users))
}
export const findUser = (username, password) => {
    const users = getUsers()
    return users.find((u) => u.username === username && u.password === password)
}
// Auth Operation
export const saveCurrentUser = (user) => {
    localStorage.setItem("CurrentUser",JSON.stringify(user))
}
export const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem("CurrentUser"))
}
export const clearCurrentUser = () => {
    localStorage.removeItem("CurrentUser")
}
// Blog Operation
const getBlog = () => {
    return JSON.parse(localStorage.getItem("blogs")) || []
}
 export const saveBlog = (blog) => {
    const blogs = getBlog()
    blogs.push(blog)
    localStorage.setItem("blogs", JSON.stringify(blogs))
}