var username = prompt("Enter your username");
var password = prompt("Enter your password");
var balance = parseFloat(prompt("Enter your balance"));

var login = false;
var ch = 0;

while (ch != 3) 
{
    ch = prompt("MAIN MENU:\n1. Register (New Account)\n2. Sign In\n3. Exit");

    if (ch == "1") 
    {
        username = prompt("Enter your username");
        password = prompt("Enter your password");
        alert("Account created/updated successfully! Now please Sign In.");
    } 
    else if (ch == "2") 
    {
        var ucheck = prompt("Enter your username");
        var pcheck = prompt("Enter your password");

        if (ucheck == username && pcheck == password && username != "") 
        {
            login = true;
            alert("Login Successful!");
            
            var bch = 0;
            while (bch != 3) 
            {
                bch = prompt("BANKING MENU:\n1. Cash Withdraw\n2. Check Balance\n3. Logout");
                
                if (bch == "1") 
                {
                    var amt = parseFloat(prompt("Enter amount to withdraw"));
                    if (amt <= balance) 
                    {
                        balance = balance - amt;
                        alert("Withdrawal successful!");
                        alert("Check your balance");
                        
                        bch = 3; 
                        login = false;
                    } 
                    else 
                    {
                        alert("Not enough balance");
                    }
                } 
                else if (bch == "2") 
                {
                    alert("Your current balance is: " + balance);
                } 
                else if (bch == "3") 
                {
                    alert("Logged out successfully.");
                    login = false;
                } 
                else 
                {
                    alert("Invalid option!");
                }
            }
        } 
        else 
        {
            alert("Invalid Username or Password!");
        }
    } 
    else if (ch == "3") 
    {
        alert("Thank you for using our bank!");
    } 
    else 
    {
        alert("Invalid option selected.");
    }
}
