# webshop-project

Group Amazing Yeah 

- FETCH

- TRY CATCH

- RENDER CARDS
The cards have 2 modes, small and modal. The switch between is done by setting the value of the "View details" button and the accessKey of the modal to the id of the item, then you use array.find where the accessKey and value is the same to know which modal to show. Find is used because you should only ever find one modal to target.

- SEARCH
Nothing special here, we made sure to make the search function not case/space sensitive and then we used "includes" in the way we've previously learned.

- FILTER
We checked the mock data to see what categories the items had and since there wasn't a lot we made it possible to filter through all of them + the option to go back to viewing all items. As a bonus we added an option to see all that was in stock, although it was a bit of an overkill considering all items in the mock data were in stock anyway.

- SORT
We decided to sort by title, price and rating as those are the most common categories to care about when web shopping. We started with sorting by an if/else statement but changed to switch since it made more sense to use switch with 5+ different cases.

To make it possible to be able to both search, filter and sort at the same time in a seamless way, we put them all in the same function (updateProducts) and rendered the cards in the end of that function rather than inside the search/filter/sort functions.

- SHOPPING CART

- ADDITIONAL FUNCTIONS

- GIT HANDLING

RESPONSIBILITIES:
- Structure in html and read-me: Juna
- Styling in CSS (with AI): Pernilla
- Product list with fetch + try/catch + loading indicator: Felix (1,6,9,10)
- Render product cards dynamically: Elias (1,10)
- Search function, Filter, Sort: Juna (2,3,7,10)
-> Filter: Category, In Stock
-> Sort: Title (A->Z/Z->A), Price (Ascending/Decending), No Sort, Rating(Ascending/Decending), 
- Shopping cart in drop-down menu (Sum, order acknowledge, +/-): Pernilla (4,5,8,10)
- Merge git-branches: Felix
- Code looks awesome: Elias

- Everything in English! (Except the page itself): All
- kebab-case in html/css, camelCase in js
- Shown on the cards:
-> Simple card: Image, title, tags, price, stock if out
-> Advanced card: Description, price, brand, mean review nr, stock nr, image (sku if time)

LEFT TO DO
- Make HTML look nice (Juna)
- Make code look nice (Elias)
- Motivate technical choices in the READ ME (Everyone)