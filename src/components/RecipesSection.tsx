import { useState } from 'react';
import { Check, Clock, RotateCcw, Users, Utensils } from 'lucide-react';
import { RECIPES, RecipeCategory, RecipeItem } from '../data/heritageData';
import { ArchivalImage } from './ArchivalImage';

const RECIPE_CATEGORIES: RecipeCategory[] = [
  'Tümü',
  'Ana Yemek ve Keşkek',
  'Hamur İşi ve Çorba',
  'Tatlı ve Süt Ürünleri',
];

const SERVING_OPTIONS = [2, 4, 6, 8];

function formatQuantity(amount: number, multiplier: number): string {
  const scaled = amount * multiplier;
  if (Number.isInteger(scaled)) {
    return scaled.toString();
  }
  const rounded = Math.round(scaled * 10) / 10;
  return rounded.toString().replace('.', ',');
}

export function RecipesSection() {
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory>('Tümü');
  const [activeRecipeId, setActiveRecipeId] = useState<string>(RECIPES[0].id);
  const [servings, setServings] = useState<number>(4);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const filteredRecipes =
    selectedCategory === 'Tümü'
      ? RECIPES
      : RECIPES.filter((recipe) => recipe.category === selectedCategory);

  const activeRecipe: RecipeItem =
    RECIPES.find((r) => r.id === activeRecipeId) ?? filteredRecipes[0] ?? RECIPES[0];

  const multiplier = servings / activeRecipe.baseServings;

  const handleCategoryChange = (category: RecipeCategory) => {
    setSelectedCategory(category);
    const matches =
      category === 'Tümü' ? RECIPES : RECIPES.filter((r) => r.category === category);
    if (matches.length > 0 && !matches.some((m) => m.id === activeRecipeId)) {
      setActiveRecipeId(matches[0].id);
    }
  };

  const toggleStep = (recipeId: string, stepIdx: number) => {
    const key = `${recipeId}-${stepIdx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetRecipeSteps = (recipeId: string) => {
    setCheckedSteps((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((key) => {
        if (key.startsWith(`${recipeId}-`)) {
          delete next[key];
        }
      });
      return next;
    });
  };

  const completedCount = activeRecipe.steps.filter(
    (_, idx) => checkedSteps[`${activeRecipe.id}-${idx}`],
  ).length;

  return (
    <section
      id="yoresel-tarifler"
      className="border-b border-[#E2DBD0] bg-[#FBF9F5] py-16 transition-colors duration-200 dark:border-[#2E2A26] dark:bg-[#1C1917] lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 border-b border-[#E2DBD0] pb-8 dark:border-[#2E2A26] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#8B2635] dark:text-[#E07A88]">
              Bölüm III · Yöresel Mutfak ve Tarif Defteri
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-4xl">
              Kazanlardan Sofra Belleğine Tarifler
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
              Balıkesir’in düğün ve hayır sofralarından günlük ev mutfağına taşınan geleneksel
              tarifler. Kişi sayısını seçerek malzeme ölçülerini uyarlayabilirsiniz.
            </p>
          </div>

          <div
            role="group"
            aria-label="Yemek kategorisi filtresi"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-[#E2DBD0] bg-[#F7F4EE] p-1 dark:border-[#2E2A26] dark:bg-[#141210]"
          >
            {RECIPE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                    isActive
                      ? 'bg-[#1E3A5F] text-[#FBF9F5] dark:bg-[#2B4C7E]'
                      : 'text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="mb-3 text-xs font-semibold tracking-wider uppercase text-[#57534E] dark:text-[#A8A29E]">
              Tarif Dizini ({filteredRecipes.length})
            </p>
            <div className="divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0] dark:divide-[#2E2A26] dark:border-[#2E2A26]">
              {filteredRecipes.map((recipe, index) => {
                const isSelected = recipe.id === activeRecipe.id;
                return (
                  <button
                    key={recipe.id}
                    type="button"
                    onClick={() => setActiveRecipeId(recipe.id)}
                    className={`group flex w-full flex-col items-start px-3 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                      isSelected
                        ? 'bg-[#EDE8DF] dark:bg-[#26221F]'
                        : 'hover:bg-[#F7F4EE] dark:hover:bg-[#141210]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                      <span className="font-medium text-[#8B2635] dark:text-[#E07A88]">
                        {recipe.category}
                      </span>
                      <span className="tabular-nums">0{index + 1}</span>
                    </div>
                    <span
                      className={`mt-1 font-serif text-lg font-semibold leading-snug ${
                        isSelected
                          ? 'text-[#1E3A5F] dark:text-[#93B8E4]'
                          : 'text-[#1C1917] group-hover:text-[#1E3A5F] dark:text-[#F5F2EB] dark:group-hover:text-[#93B8E4]'
                      }`}
                    >
                      {recipe.title}
                    </span>
                    <div className="mt-1.5 flex items-center gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                      <span>{recipe.origin.split('·')[0].trim()}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{recipe.cookTime} pişirme</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <article className="border border-[#E2DBD0] bg-[#F7F4EE] p-6 sm:p-8 dark:border-[#2E2A26] dark:bg-[#141210] lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
              <span className="font-semibold text-[#8B2635] dark:text-[#E07A88]">
                {activeRecipe.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeRecipe.origin}</span>
              <span aria-hidden="true">·</span>
              <span>{activeRecipe.difficulty}</span>
            </div>

            <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-3xl">
              {activeRecipe.title}
            </h3>

            <div className="mt-4 flex flex-wrap items-center gap-6 border-t border-b border-[#E2DBD0] py-3 text-xs text-[#44403C] dark:border-[#2E2A26] dark:text-[#D6D3CD]">
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className="h-3.5 w-3.5 text-[#1E3A5F] dark:text-[#93B8E4]"
                  aria-hidden="true"
                />
                <span>
                  Hazırlık: <strong className="font-semibold">{activeRecipe.prepTime}</strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Utensils
                  className="h-3.5 w-3.5 text-[#1E3A5F] dark:text-[#93B8E4]"
                  aria-hidden="true"
                />
                <span>
                  Pişirme: <strong className="font-semibold">{activeRecipe.cookTime}</strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users
                  className="h-3.5 w-3.5 text-[#1E3A5F] dark:text-[#93B8E4]"
                  aria-hidden="true"
                />
                <span>
                  Ölçek:{' '}
                  <strong className="font-semibold tabular-nums">{servings} Kişilik</strong>
                </span>
              </span>
            </div>

            {activeRecipe.image ? (
              <figure className="mt-6 border border-[#E2DBD0] bg-[#FBF9F5] p-3 dark:border-[#2E2A26] dark:bg-[#1C1917]">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EDE8DF] dark:bg-[#26221F]">
                  <ArchivalImage
                    src={activeRecipe.image}
                    alt={activeRecipe.imageAlt ?? activeRecipe.title}
                    fallbackTitle={activeRecipe.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                {activeRecipe.imageCaption && (
                  <figcaption className="mt-2 font-serif text-xs italic text-[#57534E] dark:text-[#A8A29E]">
                    {activeRecipe.imageCaption}
                  </figcaption>
                )}
              </figure>
            ) : (
              <div className="mt-6 flex items-center justify-between border border-[#E2DBD0] bg-[#FBF9F5] px-5 py-4 dark:border-[#2E2A26] dark:bg-[#1C1917]">
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#57534E] dark:text-[#A8A29E]">
                    Yöresel Sofra Notu
                  </p>
                  <p className="mt-1 font-serif text-base italic text-[#1C1917] dark:text-[#F5F2EB]">
                    {activeRecipe.origin} mutfağının geleneksel tarifi
                  </p>
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  className="h-11 w-11 shrink-0 text-[#8B2635]/75 dark:text-[#E07A88]/75"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M14 34h36c0 10-8 17-18 17s-18-7-18-17Z" />
                  <path d="M10 34h44" />
                  <path d="M24 26c0-4 3-5 3-9M32 25c0-4 3-5 3-9M40 26c0-4 3-5 3-9" />
                </svg>
              </div>
            )}

            <p className="mt-5 text-[15px] leading-[1.75] text-[#292524] dark:text-[#E7E3DA]">
              {activeRecipe.story}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    Malzemeler
                  </h4>
                  <div
                    role="group"
                    aria-label="Kişi sayısı seçimi"
                    className="flex items-center gap-1 rounded-sm border border-[#E2DBD0] bg-[#FBF9F5] p-0.5 dark:border-[#2E2A26] dark:bg-[#1C1917]"
                  >
                    {SERVING_OPTIONS.map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setServings(count)}
                        className={`rounded-sm px-2 py-1 text-xs font-medium tabular-nums transition-colors ${
                          servings === count
                            ? 'bg-[#1E3A5F] text-[#FBF9F5] dark:bg-[#2B4C7E]'
                            : 'text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#F5F2EB]'
                        }`}
                      >
                        {count}K
                      </button>
                    ))}
                  </div>
                </div>

                <ul className="mt-4 divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0] dark:divide-[#2E2A26] dark:border-[#2E2A26]">
                  {activeRecipe.ingredients.map((ing) => (
                    <li
                      key={ing.name}
                      className="flex items-baseline justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="text-[#292524] dark:text-[#E7E3DA]">
                        {ing.name}
                        {ing.note && (
                          <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">
                            {ing.note}
                          </span>
                        )}
                      </span>
                      <span className="font-semibold whitespace-nowrap tabular-nums text-[#1E3A5F] dark:text-[#93B8E4]">
                        {formatQuantity(ing.amount, multiplier)} {ing.unit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    Hazırlanışı{' '}
                    <span className="ml-1 text-xs font-normal tabular-nums text-[#57534E] dark:text-[#A8A29E]">
                      ({completedCount}/{activeRecipe.steps.length})
                    </span>
                  </h4>
                  {completedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => resetRecipeSteps(activeRecipe.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#F5F2EB]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Sıfırla</span>
                    </button>
                  )}
                </div>

                <ol className="mt-4 space-y-3">
                  {activeRecipe.steps.map((step, idx) => {
                    const isChecked = !!checkedSteps[`${activeRecipe.id}-${idx}`];
                    return (
                      <li key={step}>
                        <button
                          type="button"
                          onClick={() => toggleStep(activeRecipe.id, idx)}
                          className={`flex w-full items-start gap-3 border p-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                            isChecked
                              ? 'border-[#D6CEBE] bg-[#EDE8DF]/60 text-[#57534E] dark:border-[#3D3731] dark:bg-[#26221F]/60 dark:text-[#A8A29E]'
                              : 'border-[#E2DBD0] bg-[#FBF9F5] text-[#292524] hover:border-[#C7BEB0] dark:border-[#2E2A26] dark:bg-[#1C1917] dark:text-[#E7E3DA] dark:hover:border-[#3D3731]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border text-xs font-semibold tabular-nums ${
                              isChecked
                                ? 'border-[#1E3A5F] bg-[#1E3A5F] text-[#FBF9F5] dark:border-[#2B4C7E] dark:bg-[#2B4C7E]'
                                : 'border-[#C7BEB0] text-[#57534E] dark:border-[#3D3731] dark:text-[#A8A29E]'
                            }`}
                          >
                            {isChecked ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                          </span>
                          <span
                            className={`text-sm leading-relaxed ${
                              isChecked ? 'line-through' : ''
                            }`}
                          >
                            {step}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-6 border-t border-b border-[#D6CEBE] py-4 dark:border-[#3D3731]">
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#8B2635] dark:text-[#E07A88]">
                    Usta Püf Noktası
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#44403C] dark:text-[#D6D3CD]">
                    {activeRecipe.chefTip}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
