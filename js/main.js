// set current year on bottom footer
const bottomFooterYear = document.querySelector('.bottom-foter-year')

const date = new Date()
const bottomFooterCurrentYear = date.getFullYear()

bottomFooterYear.textContent = bottomFooterCurrentYear