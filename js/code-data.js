// PURPOSE: This file stores the original source code for Activities 1–12. The Code page reads this data and displays each activity.
// The code inside quotation marks is text shown to the visitor; it is not executed by this file.

// Source code shown on code.html (View Code button).
const ACTIVITY_CODE = {
 "1": [
  {
   "name": "activity1.html",
   "code": "<!DOCTYPE html>\n<html>\n        </head>\n           </title>Activity 1 </title>\n    </head>\n    <body>    \n         <h1>Ryan jade Aluto Portfolio</h1>\n       </body>\n    <html>\n"
  }
 ],
 "2": [
  {
   "name": "activity2.html",
   "code": "<!DOCTYPE html>\n</html>\n   <title>Activity 2</title>\n     </head>\n      <body style=\"background: url('images/aluto1.png') repeat center center fixed; background-size: cover;\">\"\n        <h3 style=\"color: #fefefe; font-size: 30px\">Ordered List: Favorite Fruits</h3>\n        <ol style=\"color: yellow; font-size: 25px;\">\n        <li>Apple</li>\n        <li>Banana\n          <ul>\n            <li>Lakatan</li>\n            <li>Se\u00f1orita</li>\n          </ul>\n        </li>\n        <li>Pineapple</li>\n        <li>Grapes</li>\n        <li>Macopa</li>\n     </ol>\n     <h3 style=\"color:green; font-size: 30px\">Unordered List: Bucket List</h3>\n     <ul style=\"color: blue; font-size: 25px\">\n     <li>Batanes</li>\n     <li>Squijor</li>\n     <li>Mt. Fuji</li>\n     <li>Ireleand</li>\n    </ul>\n  </body>\n</html>\n     \n\n   "
  }
 ],
 "3": [
  {
   "name": "activity3.html",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n    <title>Activity 3</title>\n</head>\n<body>\n    <table border=\"1px\" width=\"100%\" height=\"500px\" style=\"text-align:center;\">\n        <tr height=\"200px\">\n            <td><img src=\"images/butterfly1.png\" alt=\"stitch\" width=\"200px\" height=\"200px\"></td>\n            <td><img src=\"images/bird2.png\" alt=\"stitch\" width=\"200px\" height=\"200px\"></td>\n            <td><img src=\"images/fish3.png\" alt=\"stitch\" width=\"200px\" height=\"200px\"></td>\n        </tr>\n\n        <tr height=\"50px\">\n            <td>butterfly</td>\n            <td>bird</td>\n            <td>fish</td>\n        </tr>\n\n        <tr height=\"200px\">\n            <td><img src=\"images/monkey4.png\" alt=\"Stitch\" width=\"200px\" height=\"200px\"></td>\n            <td><img src=\"images/lion5.png\" alt=\"Stitch\" width=\"200px\" height=\"200px\"></td>\n            <td><img src=\"images/mvp.png\" alt=\"Stitch\" width=\"200px\" height=\"200px\"></td>\n        </tr>\n\n        <tr height=\"50px\">\n            <td>monkey</td>\n            <td>lion</td>\n            <td>just a kid with a big dream</td>\n        </tr>\n    </table>\n</body>\n</html>\n"
  }
 ],
 "4": [
  {
   "name": "activity4.html",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Document</title>\n</head>\n<body>\n    \n</body>\n</html>"
  },
  {
   "name": "contact.html",
   "code": ""
  },
  {
   "name": "home.html",
   "code": ""
  },
  {
   "name": "style.css",
   "code": ""
  }
 ],
 "5": [
  {
   "name": "activity5.html",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <title>Activity 5</title>\n    <script/>\n      let name = \"Rachelle\";\n      function myFunction(){\n        alert (\"I am an alert box!\");\n      }\n    </script>\n</head>\n<body>\n    <h2>JavaScript Alert</h2>\n    <button onclick=\"myFunction()\">Click here!</button>\n</body>\n</html>"
  }
 ],
 "6": [
  {
   "name": "activity6.html",
   "code": "<!DOCTYPE html>\n<html >\n<head>\n    <title>Activity 6</title>\n    <script>\n        function myFunction(){\n        let txt;\n        let fullName = prompt (\"Full name: \", \"Enter Full Name Here\");\n            if (fullName == null || fullName ==\"\"){\n                txt = \"The field is required!\";\n            } else {\n                txt = \"Hello, \" + fullName + \"! How are you today?\";\n            }\n            document.getElementById(\"demo\").innerHTML = txt;\n            }\n            function mySecondFunction(){\n                let txt2 =\"You are mine\";\n                document.getElementById(\"mine\").innerHTML = txt2;\n            }\n    </script>\n</head>\n<body>\n    <h2>JavaScript Prompt</h2>\n    <button onclick = \"myFunction()\">Click Here!</button>\n    <button onclick =\"mySecondFunction()\">Click Here!</button>\n    <p id = \"demo\"></p> <! -- Display output here-->\n    <p id = \"mine\"></p>  \n</body>\n</html>"
  }
 ],
 "7": [
  {
   "name": "activity7.html",
   "code": " <!DOCTYPE html>\n <html>\n <head>\n    <title>Activity 7</title>\n    <script src = \"script.js\"></script>\n </head>\n <body>\n     <h2> Arithmetic Operators</h2>\n     <form id = \"sumForm\">\n         <label for =\"num1\"> Enter first number: </label>\n         <input type = \"text\" id =\"num1\" name =\"num1\"> <br><br>\n         <label for = \"num2\">Enter second number: </label>\n         <input type = \"text\" id = \"num2\" name =\"num2\"><br><br>\n         <button type = \"button\" onclick =\"calculate()\" > Calculate</button>\n         <button type = \"reset \" onclick =\"clearFields()\">Clear</button>\n      </form> \n\n      <p id =\"sum\"></p>\n      <p id = \"diff\"></p>\n      <p id = \"prod\"></p>\n      <p id = \"qt\"></p>\n      <p id = \"remain\"></p>\n    \n    \n </body>\n </html>"
  },
  {
   "name": "script.js",
   "code": "function calculate(){\n    const num1 = parseFloat(document.getElementById(\"num1\").value);\n    const num2 =parseFloat (document.getElementById(\"num2\").value);\n\n    if (isNaN (num1)|| isNaN (num2)){\n        document.getElementById(\"sum\").innerHTML =\"Please enter valid number.\";\n        return; \n    }\n\n    const sum = num1 + num2;\n    const diff = num1 - num2;\n    const prod = num1 * num2;\n    const qt = num1 / num2;\n    const remain = num1 % num2;\n\n    document.getElementById(\"sum\").innerHTML = \"The sum is: \" + sum;\n    document.getElementById(\"diff\").innerHTML =\"The difference is:  \" + diff;\n    document.getElementById(\"prod\").innerHTML =\"The product is:  \" + prod;\n    document.getElementById(\"qt\").innerHTML =\"The qoutient is:  \" + qt;\n    document.getElementById(\"remain\").innerHTML =\"The remainder is:  \" + remain;\n\n}\nfunction clearFields(){\n    document.getElementById(\"sum\").innerHTML = \"\";\n    document.getElementById(\"diff\").innerHTML = \"\";\n    document.getElementById(\"prod\").innerHTML = \"\";\n    document.getElementById(\"qt\").innerHTML = \"\";\n    document.getElementById(\"remain\").innerHTML = \"\";\n}\n"
  }
 ],
 "8": [
  {
   "name": "activity8.html",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Activity 8 - Loops</title>\n    <style>\n    \n    </style>\n</head>\n<body>\n    <div class=\"row\">\n\n        <!-- FOR LOOP -->\n        <div class=\"left\">\n            <h2>For Loop</h2>\n            <form id=\"forForm\">\n                <table>\n                    <tr>\n                        <td><label for=\"num1\">Enter number :</label></td>\n                        <td><input type=\"text\" id=\"num1\" name=\"num1\"></td>\n                    </tr>\n                    <tr>\n                        <td><label for=\"txt1\">Enter text :</label></td>\n                        <td><input type=\"text\" id=\"txt1\" name=\"txt1\"></td>\n                    </tr>\n                    <tr>\n                        <td>\n                            <button type=\"button\" onclick=\"showForLoop()\">Show</button>\n                            <button type=\"reset\" onclick=\"clearFields1()\">Clear</button>\n                        </td>\n                    </tr>\n                </table>\n            </form>\n            <p id=\"output1\"></p>\n        </div>\n\n        <!-- WHILE LOOP -->\n        <div class=\"center\">\n            <h2>While Loop</h2>\n            <form id=\"loopForm\">\n                <table>\n                    <tr>\n                        <td><label for=\"num2\">Enter number :</label></td>\n                        <td><input type=\"text\" id=\"num2\" name=\"num2\"></td>\n                    </tr>\n                    <tr>\n                        <td><label for=\"txt2\">Enter text :</label></td>\n                        <td><input type=\"text\" id=\"txt2\" name=\"txt2\"></td>\n                    </tr>\n                    <tr>\n                        <td>\n                            <button type=\"button\" onclick=\"showWhileLoop()\">Show</button>\n                            <button type=\"reset\" onclick=\"clearFields2()\">Clear</button>\n                        </td>\n                    </tr>\n                </table>\n            </form>\n            <p id=\"output2\"></p>\n        </div>\n\n        <!-- DO WHILE LOOP -->\n        <div class=\"right\">\n            <h2>Do While Loop</h2>\n            <form id=\"doWhileForm\">\n                <table>\n                    <tr>\n                        <td><label for=\"num3\">Enter number :</label></td>\n                        <td><input type=\"text\" id=\"num3\" name=\"num3\"></td>\n                    </tr>\n                    <tr>\n                        <td><label for=\"txt3\">Enter text :</label></td>\n                        <td><input type=\"text\" id=\"txt3\" name=\"txt3\"></td>\n                    </tr>\n                    <tr>\n                        <td>\n                            <button type=\"button\" onclick=\"showDoWhileLoop()\">Show</button>\n                            <button type=\"reset\" onclick=\"clearFields3()\">Clear</button>\n                        </td>\n                    </tr>\n                </table>\n            </form>\n            <p id=\"output3\"></p>\n        </div>\n\n    </div>\n\n    <script src=\"scriptLoop.js\"></script>\n</body>\n</html>"
  },
  {
   "name": "scriptLoop.js",
   "code": "function showForLoop() {\n    let num = parseInt(document.getElementById(\"num1\").value);\n    let txt = document.getElementById(\"txt1\").value;\n    let output = document.getElementById(\"output1\");\n\n    if (isNaN(num) || num <= 0 || txt === \"\") {\n        output.innerHTML = \"Please enter a number greater than 0 and some text.\";\n        return;\n    }\n\n    let result = \"\";\n    for (let i = 1; i <= num; i++) {\n        result += i + \". \" + txt + \"<br>\";\n    }\n    output.innerHTML = result;\n}\n\nfunction clearFields1() {\n    document.getElementById(\"output1\").innerHTML = \"\";\n}\n\n\n\nfunction showWhileLoop() {\n    let num = parseInt(document.getElementById(\"num2\").value);\n    let txt = document.getElementById(\"txt2\").value;\n    let output = document.getElementById(\"output2\");\n\n    if (isNaN(num) || num <= 0 || txt === \"\") {\n        output.innerHTML = \"Please enter a number greater than 0 and some text.\";\n        return;\n    }\n\n    let result = \"\";\n    let i = 1;               \n    while (i <= num) {      \n        result += i + \". \" + txt + \"<br>\";\n        i++;                \n    }\n    output.innerHTML = result;\n}\n\nfunction clearFields2() {\n    document.getElementById(\"output2\").innerHTML = \"\";\n}\n\n\nfunction showDoWhileLoop() {\n    let num = parseInt(document.getElementById(\"num3\").value);\n    let txt = document.getElementById(\"txt3\").value;\n    let output = document.getElementById(\"output3\");\n\n    if (isNaN(num) || txt === \"\") {\n        output.innerHTML = \"Please enter a number and some text.\";\n        return;\n    }\n\n    let result = \"\";\n    let i = 1;              \n    do {\n        result += i + \". \" + txt + \"<br>\";   \n        i++;                \n    } while (i <= num);      \n    output.innerHTML = result;\n}\n\nfunction clearFields3() {\n    document.getElementById(\"output3\").innerHTML = \"\";\n}"
  }
 ],
 "9": [
  {
   "name": "activity9.html",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n   \n    <title>Activity 9</title>\n    <script src=\"script.js\"></script>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n    <div class = \"row\">\n        <div class = \"left\">\n            <h2>Generate Random Number from 1-100</h2>\n            <form id=\"loopForm\">\n                <table>\n                    <tr>\n                        <td><label class=\"num1\" for = \"num1\" id =\"num1Show\">0</label></td>\n                    </tr>\n                    <tr>\n                        <td>\n                            <button type=\"button\" onclick=\"generateNum1()\">Generate</button>\n                            <button type=\"reset\" onclick=\"clearNum1()\">Clear</button>\n                        </td>\n                    </tr>\n                </table>\n            </form>\n         </div>\n       </div>\n   </body>\n</html>"
  },
  {
   "name": "script.js",
   "code": "function generateNum1() {\n    let num1 = Math.floor(Math.random() * 500+ 1);\n    document.getElementById(\"num1Show\").innerHTML = num1;\n\n}\n  function clearNum1() {\n    document.getElementById(\"num1Show\").innerHTML = \"0\";\n}"
  }
 ],
 "10": [
  {
   "name": "activity10.html",
   "code": "<!DOCTYPE html>\n<html> \n    <head>\n        <style>\n            div {\n                width: 150px;\n                height: 100px;\n                border: 1px solid black;\n                margin: 10px;\n                padding: 5px;\n                text-align: center;\n                background-color: lightgray;\n            }\n        </style>\n        <script>\n            let x = 0;\n            let y = 0;\n            let z = 0;\n            function myMoveFunction(){\n                document.getElementById(\"demo1\").innerHTML = z +=1;\n            }\n            function myEnterFunction(){\n                document.getElementById(\"demo2\").innerHTML = x +=1;\n            }\n            function myOverFunction(){\n                document.getElementById(\"demo3\").innerHTML = y +=1;\n            }\n        </script>\n    </head>\n    <body>\n        <h1> HTML DOM Events</h1>\n        <h2> The onmouseenter Event</h2>\n        <p>The example demonstrates the difference between onmousemove, onm,ouseenter, and onmouseover.</p>\n        <div onmousemove = \"myMoveFunction()\">\n            <p>onmousemove</p>\n            <p id = \"demo1\">Mouse Over Me!</p>\n        </div>\n        <div onmouseenter = \"myEnterFunction()\">\n            <p>onmouseenter</p>\n            <p id = \"demo2\">Mouse Entered!</p>\n        </div>\n        <div onmouseover = \"myOverFunction()\">\n            <p>onmouseover</p>\n            <p id = \"demo3\">Mouse Over!</p>\n        </div>\n        <p>The onmousemove event occurs every time the mouse pointer moves while it is over an element.</p>\n        <p> The onmouseenter event occurs when the mouse pointer enters the element. </p>\n        <p> The onmouseover event occurs when the mouse pointer enters an div element</p>  \n    </body>\n</html>"
  }
 ],
 "11": [
  {
   "name": "activity11.html",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n    <title>Activity 11 - Array Random Name Picker</title>\n    <script src=\"script.js\"></script>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body> \n     <h1> Random Name Picker</h1>\n\n     <textarea id = \"namesInput\" placeholder=\"Enter name separated by comas or new lines...\"></textarea>\n\n     <div class = \" button-group\">\n        <button onclick = \"pickRandomName()\">Pick a Name </button>\n        <button class = \"clear-btn\" onclick =\"clearNames()\">Clear</button>\n     </div>\n\n     <div id = \"infoDisplay\"></div>\n     <div id = \"nameDisplay\"></div>\n    \n</body>\n</html>`"
  },
  {
   "name": "script.js",
   "code": "function pickRandomName(){\n    const input = document.getElementById('namesInput').value;\n    const names = input.split(/[\\n,]+/).map(name => name.trim()).filter(name => name !== \"\");\n\n    if (names.length === 0){\n        document.getElementById('InfoDisplay').innerText = \"\";\n        document.getElementById('nameDisplay').innerText = \"please enter atleast one name\";\nreturn;\n    }\n    const randomIndex = Math.floor(Math.random() * names.length);\n     const randomName = names[randomIndex];\n\n\n    document.getElementById('infoDisplay').innerHTML = `\n    Total Names: <strong>${names.length}</strong><br>\n    Random Number Picked : <strong>${randomIndex + 1}</strong>\n`;\n    document.getElementById('nameDisplay').innerText = randomName;\n    \n    }\nfunction clearNames() {\ndocument.getElementById('namesInput').value = \"\";\ndocument.getElementById('infoDisplay').innerText = \"\";\ndocument.getElementById('nameDisplay').innerText = \"\";\n\n\n}\n"
  },
  {
   "name": "style.css",
   "code": "body {\n    font-family: Arial, sans-serif;\n    background-color: #f0f8ff;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    height:100vh;\n    padding:20px;\n}\nh1 {\n    color:#333;\n\n}\ntextarea {\n    width:300px;\n    height: 150px;\n    padding:10px;\n    font-size: 1em;\n    margin-bottom: 10px;\n    border-radius: 8px;\n    border:1px solid #ccc;\n    resize:none;\n}\n.button-group{\n    display: flex;\n    gap: 10px;\n    margin-bottom:20px;\n}\nbutton{\n    padding:10px 20px;\n    font-size: 1em;\n    background-color: #28a745;\n    color: white;\n    border:none;\n    border-radius: 8px;\n    cursor: pointer;\n}\nbutton:hover{\n    background-color: #218838;\n}\n.clear-btn{\n    background-color: #dc3545;\n}\n.clear-btn:hover{\n    background-color: #c82333;\n}\n#infoDisplay{\n    margin-top:20px;\n    font-size: 1.5em;\n    color: #555;\n}\n#nameDisplay{\n    margin-top: 10px;\n    font-size: 4em;\n    color: #28a745;\n    font-weight: bold;\n}"
  }
 ],
 "12": [
  {
   "name": "activity12.html",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Activity 12 - API Integration Demo</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n    <h1>User Directory</h1>\n    <button id=\"loadBtn\">Load Users</button>\n    <div id=\"userList\"></div>\n    <script src=\"script.js\"></script>\n</body>\n</html>\n"
  },
  {
   "name": "script.js",
   "code": "const button = document.getElementById(\"loadBtn\");\nconst userList = document.getElementById(\"userList\");\n\nbutton.addEventListener(\"click\", getUsers);\n\nasync function getUsers() {\n    userList.textContent = \"Loading users...\";\n\n    try {\n        const response = await fetch(\"https://jsonplaceholder.typicode.com/users\");\n\n        if (!response.ok) {\n            throw new Error(\"Failed to retrieve users\");\n        }\n\n        const users = await response.json();\n        userList.innerHTML = \"\";\n\n        users.forEach(function (user) {\n            const card = document.createElement(\"div\");\n            card.className = \"user-card\";\n\n            const name = document.createElement(\"h3\");\n            name.textContent = user.name;\n\n            const email = document.createElement(\"p\");\n            email.textContent = user.email;\n\n            const city = document.createElement(\"p\");\n            city.textContent = user.address.city;\n\n            card.append(name, email, city);\n            userList.appendChild(card);\n        });\n\n        console.log(users);\n    } catch (error) {\n        userList.textContent = \"Error: \" + error.message;\n    }\n}\n"
  },
  {
   "name": "style.css",
   "code": "body {\n    font-family: Arial, sans-serif;\n    background: #f4f6f8;\n    text-align: center;\n    padding: 30px;\n}\n\nbutton {\n    padding: 12px 20px;\n    background: #2563eb;\n    color: white;\n    border: none;\n    cursor: pointer;\n}\n\n.user-card {\n    background: white;\n    padding: 15px;\n    margin: 15px auto;\n    max-width: 400px;\n    border-radius: 8px;\n}\n"
  }
 ]
};
