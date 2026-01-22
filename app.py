#!/usr/bin/env python3
"""
Shell Shock Diner - CTF Challenge
Category: Web Exploitation (OS Command Injection)
Difficulty: Easy

A retro 80s-themed burger joint that's actually a front for cybercriminals.
The "Kitchen Status" feature is vulnerable to OS command injection.

Flag Location: /opt/secret/evidence.txt
"""

import os
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)
app.secret_key = os.urandom(24)

# ============================================================================
# MENU DATA - Tech-punny diner items
# ============================================================================
MENU_ITEMS = [
    {
        "name": "Stack Overflow Burger",
        "emoji": "🍔",
        "description": "A towering burger that just keeps growing until it crashes",
        "price": "$9.99"
    },
    {
        "name": "Heap Corruption Fries",
        "emoji": "🍟",
        "description": "Randomly arranged fries that somehow taste better broken",
        "price": "$4.99"
    },
    {
        "name": "Buffer Overflow Shake",
        "emoji": "🥤",
        "description": "So thick it overflows the cup every single time",
        "price": "$5.99"
    },
    {
        "name": "Null Pointer Nuggets",
        "emoji": "🍗",
        "description": "Sometimes they're there, sometimes they're not",
        "price": "$6.99"
    },
    {
        "name": "Segfault Sundae",
        "emoji": "🍨",
        "description": "A dessert so good it'll crash your system",
        "price": "$7.99"
    },
    {
        "name": "Race Condition Rings",
        "emoji": "🧅",
        "description": "Order two, and whichever arrives first wins",
        "price": "$3.99"
    },
    {
        "name": "Memory Leak Lemonade",
        "emoji": "🍋",
        "description": "Free refills that slowly drain your resources",
        "price": "$2.99"
    },
    {
        "name": "Fork Bomb Float",
        "emoji": "🍦",
        "description": "One becomes two, two becomes four...",
        "price": "$4.99"
    }
]

# Kitchen stations for the "status check" feature
KITCHEN_STATIONS = ["grill", "fryer", "prep", "dishwash", "storage", "freezer"]


# ============================================================================
# ROUTES
# ============================================================================

@app.route('/')
def index():
    """
    Home page - Display the retro diner menu
    <!-- Easter egg: The best hackers always check the source -->
    """
    return render_template('index.html', menu_items=MENU_ITEMS)


@app.route('/order', methods=['GET', 'POST'])
def order():
    """
    Order page - DECOY/Red herring
    This page looks functional but is NOT vulnerable.
    It's designed to distract players from the real vulnerability.
    """
    message = None
    if request.method == 'POST':
        # Safely handle form data - NOT vulnerable
        item = request.form.get('item', 'Unknown Item')
        quantity = request.form.get('quantity', '1')

        # Sanitize for display only (this is the secure page)
        item = item[:50]  # Limit length
        try:
            quantity = int(quantity)
            if quantity < 1 or quantity > 99:
                quantity = 1
        except ValueError:
            quantity = 1

        message = f"Order placed! {quantity}x {item} coming right up! 🍔"

    return render_template('order.html', menu_items=MENU_ITEMS, message=message)


@app.route('/status', methods=['GET', 'POST'])
def status():
    """
    Kitchen Status page - VULNERABLE TO COMMAND INJECTION

    This endpoint accepts a 'station' parameter and executes a ping command
    to "check" if the kitchen station is responsive.

    Vulnerability: The station input is passed directly to os.popen()
    Security: Only semicolons are blocked (intentionally weak filter)

    Bypass methods that work:
    - Pipe: station | command
    - OR: station || command
    - AND: station && command
    - Command substitution: $(command)
    - Backticks: `command`
    - Newline: %0a
    """
    output = ""
    station_input = ""

    if request.method == 'POST':
        station = request.form.get('station', '').strip()
        station_input = station

        # ================================================================
        # INTENTIONALLY WEAK FILTER - Only blocks semicolons
        # This is the CTF challenge - players need to find bypass methods
        # ================================================================
        if ';' in station:
            output = "⚠️ SECURITY ALERT: Invalid input detected!\n"
            output += "Nice try, script kiddie. Bobby Tables says hi. 😏\n"
            output += "Our advanced security system blocked your attack."
        elif not station:
            output = "Please enter a kitchen station to check."
        else:
            # VULNERABLE: Direct command execution without proper sanitization
            try:
                # The vulnerability: user input directly in command string
                cmd = f"ping -c 1 {station} 2>&1"
                result = os.popen(cmd).read()

                if result:
                    output = result
                else:
                    output = f"Station '{station}' did not respond."

            except Exception as e:
                output = f"System error: {str(e)}"

    return render_template('status.html',
                         output=output,
                         station_input=station_input,
                         stations=KITCHEN_STATIONS)


@app.route('/about')
def about():
    """
    About page - Contains hints for players
    References Bobby Tables (SQL injection meme) as the owner
    Hints about /opt directory containing sensitive data
    """
    return render_template('about.html')


@app.route('/health')
def health():
    """Health check endpoint for container orchestration"""
    return jsonify({"status": "healthy", "service": "shell-shock-diner"})


# ============================================================================
# ERROR HANDLERS
# ============================================================================

@app.errorhandler(404)
def not_found(e):
    return render_template('base.html',
                         title="404 - Not Found",
                         content="<h1>404</h1><p>This page doesn't exist, but the flag does... somewhere.</p>"), 404


@app.errorhandler(500)
def server_error(e):
    return render_template('base.html',
                         title="500 - Server Error",
                         content="<h1>500</h1><p>Something crashed. Was it... intentional?</p>"), 500


# ============================================================================
# MAIN
# ============================================================================

if __name__ == '__main__':
    # Run on port 80 for container deployment
    # Debug mode OFF for production/CTF
    app.run(host='0.0.0.0', port=80, debug=False)
