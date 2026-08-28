
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/favorites" | "/meal-plan" | "/my-recipes" | "/my-recipes/new" | "/my-recipes/[id]" | "/my-recipes/[id]/edit" | "/recipe" | "/recipe/[id]" | "/{recipe" | "/{recipe/[id],favorites,meal-plan,my-recipes" | "/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes" | "/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes/[id]" | "/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes/[id]/edit}";
		RouteParams(): {
			"/my-recipes/[id]": { id: string };
			"/my-recipes/[id]/edit": { id: string };
			"/recipe/[id]": { id: string };
			"/{recipe/[id],favorites,meal-plan,my-recipes": { id: string };
			"/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes": { id: string };
			"/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes/[id]": { id: string; id: string };
			"/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes/[id]/edit}": { id: string; id: string }
		};
		LayoutParams(): {
			"/": { id?: string | undefined };
			"/favorites": Record<string, never>;
			"/meal-plan": Record<string, never>;
			"/my-recipes": { id?: string | undefined };
			"/my-recipes/new": Record<string, never>;
			"/my-recipes/[id]": { id: string };
			"/my-recipes/[id]/edit": { id: string };
			"/recipe": { id?: string | undefined };
			"/recipe/[id]": { id: string };
			"/{recipe": { id?: string | undefined };
			"/{recipe/[id],favorites,meal-plan,my-recipes": { id: string };
			"/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes": { id: string };
			"/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes/[id]": { id: string };
			"/{recipe/[id],favorites,meal-plan,my-recipes/new,my-recipes/[id]/edit}": { id: string }
		};
		Pathname(): "/" | "/favorites" | "/meal-plan" | "/my-recipes" | "/my-recipes/new" | `/my-recipes/${string}/edit` & {} | `/recipe/${string}` & {};
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): string & {};
	}
}