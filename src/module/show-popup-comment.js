import addNewComment from './add-new-comment.js';
import showCommentsList from './show-comments.js';
import { createYouTubeSection } from './youtube-video.js';

async function showPopupComment(id) {
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  const data = await response.json();
  const mealData = data.meals[0];

  const mainSection = document.querySelector('header');
  const meal = document.createElement('div');
  meal.className = 'meal-popup';

  const closeIcon = document.createElement('a');
  closeIcon.className = 'fa fa-times';
  meal.appendChild(closeIcon);

  closeIcon.addEventListener('click', () => {
    meal.remove();
  });

  const div = document.createElement('div');
  div.className = 'meal-popup-div-img';
  meal.appendChild(div);

  const img = document.createElement('img');
  img.src = `${mealData.strMealThumb}`;
  div.appendChild(img);

  const p1 = document.createElement('h2');
  p1.textContent = `${mealData.strMeal}`;
  meal.appendChild(p1);

  const IngredientsDiv = document.createElement('div');
  IngredientsDiv.className = 'Ingredients';
  meal.appendChild(IngredientsDiv);

  const Ingredients = document.createElement('ul');
  IngredientsDiv.appendChild(Ingredients);

  for (let i = 1; i <= 20; i += 1) {
    const value = mealData[`strIngredient${i}`];
    if (value && value.trim() !== '') {
      const ingredientName = value.trim();
      const IngredientsItems1 = document.createElement('li');
      Ingredients.appendChild(IngredientsItems1);

      const imgIngredients1 = document.createElement('img');
      imgIngredients1.src = `https://www.themealdb.com/images/ingredients/${encodeURIComponent(ingredientName)}.png`;
      imgIngredients1.alt = ingredientName;
      IngredientsItems1.appendChild(imgIngredients1);

      const IngredientsName1 = document.createElement('h3');
      IngredientsName1.textContent = ingredientName;
      IngredientsItems1.appendChild(IngredientsName1);
    }
  }

  const Category = document.createElement('h4');
  Category.textContent = 'Category: ';
  meal.appendChild(Category);

  const CategorySpan1 = document.createElement('span');
  CategorySpan1.textContent = mealData.strCategory;
  Category.appendChild(CategorySpan1);

  const Area = document.createElement('h4');
  Area.textContent = 'Area: ';
  meal.appendChild(Area);

  const CategorySpan2 = document.createElement('span');
  CategorySpan2.textContent = mealData.strArea;
  Area.appendChild(CategorySpan2);

  const d = document.createElement('p');
  d.textContent = `${mealData.strInstructions}`;
  meal.appendChild(d);

  const youtubeSection = createYouTubeSection(mealData.strYoutube, mealData.strMeal);
  if (youtubeSection) {
    meal.appendChild(youtubeSection);
  }

  // Comments
  const commentsContainer = document.createElement('div');
  commentsContainer.className = 'meal-popup-comments-container';
  meal.appendChild(commentsContainer);

  showCommentsList(id);

  const form = document.createElement('form');
  form.className = 'meal-popup-add-comment-form';
  meal.appendChild(form);

  const formTitle = document.createElement('h3');
  formTitle.className = 'meal-popup-add-comment-form-title';
  formTitle.innerHTML = 'Add a comment';
  form.appendChild(formTitle);

  const formUsername = document.createElement('input');
  formUsername.className = 'meal-popup-add-comment-form-username';
  formUsername.setAttribute('placeholder', 'Your name');
  form.appendChild(formUsername);

  const formComment = document.createElement('textarea');
  formComment.className = 'meal-popup-add-comment-form-comment';
  formComment.setAttribute('placeholder', 'Your insights');
  form.appendChild(formComment);

  const formBtn = document.createElement('button');
  formBtn.className = 'meal-popup-add-comment-form-btn';
  formBtn.setAttribute('placeholder', 'Your comment');
  formBtn.innerHTML = 'Comment';
  form.appendChild(formBtn);

  const formResContainer = document.createElement('p');
  formResContainer.className = 'meal-popup-add-comment-form-res';
  form.appendChild(formResContainer);

  formBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (formUsername.value && formComment.value) {
      addNewComment(id, formUsername.value, formComment.value);
    } else {
      const formRes = document.createElement('p');
      formRes.className = 'meal-popup-add-comment-form-res';
      formRes.innerHTML = 'Username and comment should not be empty';
      formResContainer.innerHTML = '';
      formResContainer.appendChild(formRes);
    }
  });

  mainSection.appendChild(meal);
}

export default showPopupComment;
