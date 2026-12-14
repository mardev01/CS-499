# Enhancement Two: Algorithms and Data Structures

Marwan Alrifaie  
Southern New Hampshire University  
CS-499 Computer Science  
Professor Neil Kalinowski  
Nov 22, 2026

## Artifact Description

I continued using Travlr Getaways for the algorithms and data structures category. The Angular administration page stores the API response as an array of Trip objects and repeats through that array to create the trip cards. Before this enhancement, the application only displayed the records in the order they were returned.

This artifact is not built around a complicated algorithm, which is one reason I had to choose an improvement that actually fit the application. Sorting by price makes sense for travel information because it gives the user a direct way to compare the displayed options.

## What I Improved

I added a merge-sort function that orders trips from lowest to highest or highest to lowest price. The function divides the array into smaller sections, recursively sorts each side, and merges them back together. When two prices match, the trip code is used as a tie-breaker. That keeps the result predictable instead of allowing equal-price trips to appear in an unclear order.

The function always returns a new array. The component keeps the original API response separately, so choosing Default restores the exact order that was received. This uses additional memory, but it avoids changing the source collection and makes the page behavior easier to understand.

I also implemented insertion sort as a comparison algorithm. It is not used by the interface, but the tests confirm that both algorithms produce the same ordering. Merge sort has O(n log n) time in the best, average, and worst cases, while insertion sort can reach O(n²) as the collection grows. Insertion sort can still be reasonable for a very small or almost-sorted array, but merge sort gives more predictable performance for a growing trip collection. Its trade-off is O(n) additional space for merging.

The sorting tests cover both directions, equal-price ties, empty and one-item arrays, nonmutation of the original collection, and agreement between merge sort and insertion sort. The component tests also confirm that the default order can be restored after sorting.

## Course Outcome Coverage

This enhancement most directly supports the outcome about designing and evaluating a computing solution using algorithmic principles. I used an array as the main data structure, created a comparator with a secondary key, implemented a recursive divide-and-conquer algorithm, and compared its time and space behavior with another sorting approach.

It also supports the outcome about using computing tools to create something useful. The algorithm is connected to the actual Angular interface instead of being left as a separate classroom example. The user can change the order of the current filtered results, and the application still protects the original data.

My Module One plan called for merge sort and an insertion-sort comparison. The first milestone version used JavaScript's built-in sort because I was trying to keep the change small. Based on the instructor's feedback about showing a more substantial improvement, I returned to the original plan for the final artifact. The custom implementation and comparison tests now provide clearer evidence of the algorithmic decisions I made.

## Reflection

At first, sorting the trips sounded like a basic feature. The details made it more meaningful. I had to decide how to handle matching prices, whether descending order should reverse the code tie-breaker, and whether the function should change the original array. I kept trip codes in ascending order for equal prices in both directions because that makes the result consistent.

The most important lesson was that algorithm selection depends on the situation. The current seed file has only three trips, so almost any sorting method would feel fast. The purpose of comparing the algorithms was not to claim a visible speed improvement with three records. It was to show how the behavior changes as the collection grows and why predictable O(n log n) performance can be worth the extra memory. This gave me a better way to connect algorithm analysis to an actual feature.

## Reference

Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). Introduction to algorithms (4th ed.). MIT Press.
