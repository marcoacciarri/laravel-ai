import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \Laravel\Jetstream\Http\Controllers\Livewire\TeamController::create
* @see vendor/laravel/jetstream/src/Http/Controllers/Livewire/TeamController.php:39
* @route '/teams/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/teams/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravel\Jetstream\Http\Controllers\Livewire\TeamController::create
* @see vendor/laravel/jetstream/src/Http/Controllers/Livewire/TeamController.php:39
* @route '/teams/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravel\Jetstream\Http\Controllers\Livewire\TeamController::create
* @see vendor/laravel/jetstream/src/Http/Controllers/Livewire/TeamController.php:39
* @route '/teams/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \Laravel\Jetstream\Http\Controllers\Livewire\TeamController::create
* @see vendor/laravel/jetstream/src/Http/Controllers/Livewire/TeamController.php:39
* @route '/teams/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \Laravel\Jetstream\Http\Controllers\Livewire\TeamController::show
* @see vendor/laravel/jetstream/src/Http/Controllers/Livewire/TeamController.php:19
* @route '/teams/{team}'
*/
export const show = (args: { team: string | number } | [team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/teams/{team}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravel\Jetstream\Http\Controllers\Livewire\TeamController::show
* @see vendor/laravel/jetstream/src/Http/Controllers/Livewire/TeamController.php:19
* @route '/teams/{team}'
*/
show.url = (args: { team: string | number } | [team: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { team: args }
    }

    if (Array.isArray(args)) {
        args = {
            team: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        team: args.team,
    }

    return show.definition.url
            .replace('{team}', parsedArgs.team.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Laravel\Jetstream\Http\Controllers\Livewire\TeamController::show
* @see vendor/laravel/jetstream/src/Http/Controllers/Livewire/TeamController.php:19
* @route '/teams/{team}'
*/
show.get = (args: { team: string | number } | [team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \Laravel\Jetstream\Http\Controllers\Livewire\TeamController::show
* @see vendor/laravel/jetstream/src/Http/Controllers/Livewire/TeamController.php:19
* @route '/teams/{team}'
*/
show.head = (args: { team: string | number } | [team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

const teams = {
    create: Object.assign(create, create),
    show: Object.assign(show, show),
}

export default teams