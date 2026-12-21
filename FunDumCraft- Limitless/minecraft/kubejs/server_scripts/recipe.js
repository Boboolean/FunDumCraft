ServerEvents.recipes(event => {
    event.shaped('minecraft:beacon',[
        'AAA',
        'ABA',
        'CDC'
    ],{
        A: 'minecraft:glass',
        B: 'create_enchantment_industry:super_enchanting_template',
        C: 'minecraft:obsidian',
        D: 'enderscape:nebulite_block'
    })
    event.shaped('minecraft:lodestone',[
        'AAA',
        'ABA',
        'AAA'
    ],{
        A: 'minecraft:chiseled_stone_bricks',
        B: 'minecraft:iron_ingot'
    })
    event.shaped('aperture_innovations:portal_gun[aperture_innovations:portal_gun_variant="aperture_innovations:chell"]',[
        'AED',
        'ABD',
        'ACA'
    ],{
        A: 'antarchy:titanium_ingot',
        B: 'minecraft:nether_star',
        C: 'antarchy:bluestone_comparator',
        D: 'antarchy:nightmare_scale',
        E: 'minecraft:netherite_ingot'
    })
    event.shapeless('aperture_innovations:portal_gun[aperture_innovations:portal_gun_variant="aperture_innovations:atlas"]', [
        'aperture_innovations:portal_gun',
        'minecraft:amethyst_shard'])
    event.shapeless('aperture_innovations:portal_gun[aperture_innovations:portal_gun_variant="aperture_innovations:pbody"]', [
        'aperture_innovations:portal_gun',
        'minecraft:blaze_powder'])
    event.shapeless('aperture_innovations:portal_gun[aperture_innovations:portal_gun_variant="aperture_innovations:reloaded"]', [
        'aperture_innovations:portal_gun',
        'minecraft:emerald'])
    event.shapeless('aperture_innovations:portal_gun[aperture_innovations:portal_gun_variant="aperture_innovations:chell"]', [
        'aperture_innovations:portal_gun',
        'supplementaries:soap'])
    event.shaped('2x tempad:time_steel',[
        'AB',
        'BA'
    ],{
        A: 'minecraft:netherite_scrap',
        B: 'enderscape:shadoline_ingot'
    })
    event.shaped('tempad:tempad',[
        'AAA',
        'BCD',
        'EFE'
    ],{
        A: 'minecraft:tinted_glass',
        B: 'vista:mirror',
        C: 'enderscape:mirror[enderscape:current_nebulite_fuel=5]',
        D: 'minecraft:redstone_lamp',
        E: 'tempad:time_steel',
        F: 'tempad:chronon_battery'
    })

    event.recipes.create.mixing('2x tempad:time_steel', ['enderscape:shadoline_ingot', 'minecraft:netherite_scrap']).superheated()
})

ServerEvents.recipes(event => {
    //Remove by recipe ID
    [
        'minecraft:beacon',
        'minecraft:sugar_from_sugar_cane',
        'mynethersdelight:crafting/sugar_alt',
        'enderscape:nebulite_from_smelting_nebulite_ore',
        'enderscape:nebulite_from_blasting_nebulite_ore',
        'aeronautics_utility_objects:damping_stress_bearing',
        'endermanoverhaul:ender_pearl',
        'aperture_innovations:concrete_surface_block',
        'tempad:time_steel_shaped',
        'tempad:time_steel_create',
        'thaumaturge:plate_brass',
        'thaumaturge:plate_iron'

    ].forEach((recipeID) => event.remove({id: recipeID}));
    
    //Remove by item ID
    [
        'minecraft:lodestone',
        'aperture_innovations:portal_gun',
        'tempad:tempad'
    ].forEach((itemID) => event.remove({output: itemID}));
    
    //Remove all recipes an item is related to. For example putting 'minecraft:bonemeal' here would remove the recipe for bone blocks as well.
    [

    ].forEach((ingredientID) => event.remove({input: ingredientID}));
})