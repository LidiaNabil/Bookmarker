var bookmarkName = document.getElementById('BookmarkName')
var websiteUrl = document.getElementById('WebsiteUrl')

var seachInput = document.getElementById('seachBookmark')

var tableData = document.getElementById('tableData')


var submitBtn = document.getElementById('submitBtn')
var saveBtn = document.getElementById('saveBtn')

var alertMsg = document.getElementById('alertMsg')

var cover = document.getElementById("Cover")
var coverText = document.getElementById("coverText")



function clearCover() {
    cover.classList.remove('w-100')
    cover.classList.add('w-0')

    coverText.classList.add('opacity-0')
}


var bookmarkList;
if (localStorage.getItem('bookmarkList') != null) {
    bookmarkList = JSON.parse(localStorage.getItem('bookmarkList'))
    displayBookmark(bookmarkList)
} else
    bookmarkList = []



function check() {
    if ((validationName() == 'not validate') || (validationUrl() == 'not validate')) {
        alertMsg.classList.remove('d-none')
        return false
    } else {
        alertMsg.classList.add('d-none')
        return true
    }
}

function closeAlert() {
    alertMsg.classList.add('d-none')
}



function addBookmark() {
    if (!check()) {
        return ''
    }
    var bookmark = {
        name: bookmarkName.value,
        url: websiteUrl.value
    }
    bookmarkList.push(bookmark)
    localStorage.setItem('bookmarkList', JSON.stringify(bookmarkList))

    clearForm()
    displayBookmark(bookmarkList)
}

function clearForm() {
    bookmarkName.value = null
    websiteUrl.value = null
    bookmarkName.classList.remove('is-valid')
    websiteUrl.classList.remove('is-valid')

}


function displayBookmark(arr) {
    var content = ``
    for (var i = 0; i < arr.length; i++) {
        content += `
                        <tr class="border-bottom ">
                            <td class="py-3 ">${i+1}</td>
                            <td>${arr[i].name}</td>
                            <td> <a href="${arr[i].url}" target="_blank"><button class="btn btn-secondary text-white  specialFont"><i class="fa-solid fa-eye"></i> <span class=" d-none d-sm-inline"> Visit</span></button></a></td>
                            <td><button onclick="updateForm(${i})"class="btn btn-success text-white specialFont "><i class=" fa-solid fa-arrows-rotate"></i> <span class=" d-none d-sm-inline"> Update</span></button></td>
                            <td><button onclick="deleteBookmark(${i})"class="btn btn-dark specialFont"><i class="fa-solid fa-trash-can"></i> <span class=" d-none d-sm-inline"> Delete</span Delete</button></td>
                            </tr>`
    }
    tableData.innerHTML = content
}



function deleteBookmark(deleteIndex) {
    bookmarkList.splice(deleteIndex, 1)
    localStorage.setItem('bookmarkList', JSON.stringify(bookmarkList))

    displayBookmark(bookmarkList)
}

var Index;

function updateForm(updateIndex) {
    bookmarkName.value = bookmarkList[updateIndex].name
    websiteUrl.value = bookmarkList[updateIndex].url
    submitBtn.classList.add('d-none')
    saveBtn.classList.remove('d-none')
    Index = updateIndex
}

function updateBookmark() {
    if (!check()) {
        return ''
    }
    bookmarkList[Index].name = bookmarkName.value
    bookmarkList[Index].url = websiteUrl.value
    submitBtn.classList.remove('d-none')
    saveBtn.classList.add('d-none')

    localStorage.setItem('bookmarkList', JSON.stringify(bookmarkList))

    clearForm()
    displayBookmark(bookmarkList)
}



function searchBookmark() {
    var searchResult = []
    for (var i = 0; i < bookmarkList.length; i++) {
        if (bookmarkList[i].name.includes(seachInput.value)) {
            searchResult.push(bookmarkList[i])
        }
    }
    displayBookmark(searchResult)

}



function validationName() {
    var regex = /\w{3}/
    if (regex.test(bookmarkName.value) == true) {
        bookmarkName.classList.add('is-valid')
        bookmarkName.classList.remove('is-invalid')
        return 'validate'
    } else {
        bookmarkName.classList.remove('is-valid')
        bookmarkName.classList.add('is-invalid')
        return 'not validate'
    }

}


function validationUrl() {
    var regex = /^(https:\/\/)\w+(\.com)$/
    if (regex.test(websiteUrl.value) == true) {
        websiteUrl.classList.add('is-valid')
        websiteUrl.classList.remove('is-invalid')
        return 'validate'
    } else {
        websiteUrl.classList.remove('is-valid')
        websiteUrl.classList.add('is-invalid')
        return 'not validate'
    }

}