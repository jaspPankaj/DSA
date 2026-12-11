// Create an ARDHA Jewels payment validation function.

// Requirements:
// 1. Create a function called makePayment(amount).
const makePayment = (amount) =>{
    // 5. Use try...catch to handle errors.
    try{
        // 2. If amount is less than or equal to 0, throw an error: "Invalid payment amount!".
        if(amount <= 0)
        {
            throw new Error("Invalid payment amount!");
        } 
        // 3. If amount is greater than ₹50,000, throw an error: "".
        else if(amount > 50000)
        {
            throw new Error("Payment limit exceeded!");
        }
        else{
            // 4. Otherwise, print "Payment successful!".
            console.log("Payment successful!");
        }       


    }
    catch(error)
    {
        console.log(error.message);
    }

    // 6. Use finally to print "Payment process completed.".

    finally{
        console.log("Payment process completed.")
    }


};

// Test it with:
// makePayment(500);
// makePayment(0);
// makePayment(60000);
makePayment(500);
makePayment(0);
makePayment(60000);





