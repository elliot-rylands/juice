<?php
/**
 * Plugin Name:       Juice
 * Plugin URI:        https://github.com/elliot-rylands/juice
 * Description:       Add life to your site. 100+ smart interactions and behaviours: add a class like juice-hover-lift to any block (Advanced > Additional CSS class).
 * Version:           0.2.0
 * Requires at least: 6.0
 * Author:            Elliot Rylands
 * Author URI:        https://elliotrylands.com
 * License:           MIT
 */

if (!defined('ABSPATH')) exit;

const JUICE_VERSION = '0.2.0';

add_action('wp_enqueue_scripts', function () {
    $src = apply_filters('juice_script_src', 'https://cdn.jsdelivr.net/gh/elliot-rylands/juice@main/cdn/juice.min.js');
    wp_enqueue_script('juice', $src, [], JUICE_VERSION, ['strategy' => 'defer', 'in_footer' => true]);
});

// Pass the tier option through to the script tag.
add_filter('script_loader_tag', function ($tag, $handle) {
    if ($handle !== 'juice') return $tag;
    $tier = get_option('juice_max_tier', 'bold');
    return $tier === 'bold' ? $tag : str_replace(' src=', ' data-tier="' . esc_attr($tier) . '" src=', $tag);
}, 10, 2);

// Settings > Juice: cap how bold the whole site can get.
add_action('admin_menu', function () {
    add_options_page('Juice', 'Juice', 'manage_options', 'juice', function () {
        if (isset($_POST['juice_max_tier']) && check_admin_referer('juice_settings')) {
            update_option('juice_max_tier', sanitize_text_field($_POST['juice_max_tier']));
            echo '<div class="updated"><p>Saved.</p></div>';
        }
        $tier = get_option('juice_max_tier', 'bold'); ?>
        <div class="wrap">
            <h1>Juice</h1>
            <p>Add a class to any block under <strong>Advanced &rsaquo; Additional CSS class(es)</strong>, for example <code>juice-hover-lift juice-juice-splash</code>.
               Browse every behaviour in the <a href="https://juice-dev-kappa.vercel.app/playground.html" target="_blank">playground</a>.</p>
            <form method="post">
                <?php wp_nonce_field('juice_settings'); ?>
                <table class="form-table"><tr><th>Boldest allowed</th><td>
                    <select name="juice_max_tier">
                        <?php foreach (['tame' => 'Tame (product UI)', 'lively' => 'Lively', 'bold' => 'Bold (everything)'] as $v => $l): ?>
                            <option value="<?php echo esc_attr($v); ?>" <?php selected($tier, $v); ?>><?php echo esc_html($l); ?></option>
                        <?php endforeach; ?>
                    </select>
                    <p class="description">Juice also skips hover effects on touch screens and movement for visitors who prefer reduced motion.</p>
                </td></tr></table>
                <?php submit_button(); ?>
            </form>
        </div>
    <?php });
});
