const express = require('express');
const app = express();

// Configure EJS and form parsing
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// Local array acting as temporary storage
let foodInventory = [
    { id: 1, name: 'Milk', expiry: '2026-06-01' },
    { id: 2, name: 'Eggs', expiry: '2026-05-30' }
];

// 1. Home Route
app.get('/', function(req, res) {
    res.render('index');
});

// 2. Read Route (View Inventory)
app.get('/inventory', function(req, res) {
    res.render('inventory', { items: foodInventory });
});

// 3. Create Route - Display Form
app.get('/add', function(req, res) {
    res.render('add');
});

// 4. Create Route - Handle Form Submission
app.post('/add', function(req, res) {
    let newItem = {
        id: foodInventory.length + 1,
        name: req.body.foodName,
        expiry: req.body.expiryDate
    };
    foodInventory.push(newItem);
    res.redirect('/inventory');
});

// 5. Update Route - Display Edit Form with Data
app.get('/edit/:id', function(req, res) {
    let itemId = parseInt(req.params.id);
    
    // Find the item to edit
    let foundItem = foodInventory.find(function(item) {
        return item.id === itemId;
    });
    
    res.render('edit', { item: foundItem });
});

// 6. Update Route - Handle Form Submission
app.post('/edit/:id', function(req, res) {
    let itemId = parseInt(req.params.id);
    
    // Find the item and change its values
    foodInventory.forEach(function(item) {
        if (item.id === itemId) {
            item.name = req.body.foodName;
            item.expiry = req.body.expiryDate;
        }
    });
    
    res.redirect('/inventory');
});

// 7. Delete Route
app.post('/delete', function(req, res) {
    let itemId = parseInt(req.body.id);
    
    foodInventory = foodInventory.filter(function(item) {
        return item.id !== itemId;
    });
    
    res.redirect('/inventory');
});

// Start Server
app.listen(3000, function() {
    console.log('Server is running on http://localhost:3000');
});