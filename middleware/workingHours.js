// Middleware to check if request is within working hours (Mon-Fri, 9-17)
const workingHoursMiddleware = (req, res, next) => {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours();
    
    // Check if it's weekday (Monday to Friday) and within working hours (9 to 17)
    const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;
    
    if (isWeekday && isWorkingHour) {
        next(); // Allow access to the route
    } else {
        res.status(503).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Outside Working Hours</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <h1>⏰ Website Unavailable</h1>
                    <p>Our website is only available during working hours:</p>
                    <div class="hours-info">
                        <strong>Monday to Friday</strong><br>
                        9:00 AM - 5:00 PM
                    </div>
                    <p>Please visit us during business hours.</p>
                    <a href="/" class="btn">Try Again</a>
                </div>
            </body>
            </html>
        `);
    }
};

module.exports = workingHoursMiddleware;