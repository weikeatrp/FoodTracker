const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

<<<<<<< HEAD
let foodInventory = [
    { id: 1, name: 'Milk', expiry: '2026-06-01' },
    { id: 2, name: 'Eggs', expiry: '2026-05-30' }
];

app.get('/', function(req, res) {
    res.render('index');
});

app.get('/inventory', function(req, res) {
    res.render('inventory', { items: foodInventory });
});

app.get('/add', function(req, res) {
    res.render('add');
});

app.post('/add', function(req, res) {
    let newItem = {
        id: foodInventory.length + 1,
        name: req.body.foodName,
        expiry: req.body.expiryDate
    };
    foodInventory.push(newItem);
    res.redirect('/inventory');
});

app.get('/edit/:id', function(req, res) {
    let itemId = parseInt(req.params.id);
    
    let foundItem = foodInventory.find(function(item) {
        return item.id === itemId;
    });
    
    res.render('edit', { item: foundItem });
});

app.post('/edit/:id', function(req, res) {
    let itemId = parseInt(req.params.id);
    
    foodInventory.forEach(function(item) {
        if (item.id === itemId) {
            item.name = req.body.foodName;
            item.expiry = req.body.expiryDate;
        }
    });
    
    res.redirect('/inventory');
});

app.post('/delete', function(req, res) {
    let itemId = parseInt(req.body.id);
    
    foodInventory = foodInventory.filter(function(item) {
        return item.id !== itemId;
    });
    
    res.redirect('/inventory');
});

app.listen(3000, function() {
    console.log('Server is running on http://localhost:3000');
});
=======
c = a + b
console.log(c)

d = a * b
console.log(d)
>>>>>>> 7daf5aaec21aeeb58113b2d5149e6687e05b4920
