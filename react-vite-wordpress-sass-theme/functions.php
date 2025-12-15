<?php
add_action('wp_enqueue_scripts', function () {
  $dir = get_stylesheet_directory();
  $uri = get_stylesheet_directory_uri();

$manifest_path = $dir . '/build/.vite/manifest.json';
  if (!file_exists($manifest_path)) {
    error_log("VITE: manifest missing at: " . $manifest_path);
    return;
  }

  $manifest = json_decode(file_get_contents($manifest_path), true);
  if (!is_array($manifest)) {
    error_log("VITE: manifest json invalid");
    return;
  }

  // Helper: find entry even if manifest uses ./js/main.jsx or similar
  $find = function(string $entry) use ($manifest) {
    $candidates = [$entry, './'.$entry, ltrim($entry, './')];
    foreach ($candidates as $k) {
      if (!empty($manifest[$k])) return $manifest[$k];
    }
    foreach ($manifest as $k => $v) {
      if (str_ends_with($k, $entry)) return $v;
    }
    return null;
  };

  // CSS
  $css = $find('styles/main.scss');
  if (!empty($css['file'])) {
    $cssRel = $css['file'];
    $cssAbs = $dir . '/build/' . $cssRel;
    wp_enqueue_style(
      'custom-styles',
      $uri . '/build/' . $cssRel,
      [],
      file_exists($cssAbs) ? filemtime($cssAbs) : null
    );
  } else {
    error_log("VITE: CSS entry not found in manifest (styles/main.scss)");
  }

  // JS (module)
  $js = $find('js/main.jsx');
  if (!empty($js['file'])) {
    $jsRel = $js['file'];
    $jsAbs = $dir . '/build/' . $jsRel;
    $handle = 'custom-app';

    wp_enqueue_script(
      $handle,
      $uri . '/build/' . $jsRel,
      [],
      file_exists($jsAbs) ? filemtime($jsAbs) : null,
      true
    );

    add_filter('script_loader_tag', function ($tag, $h, $src) use ($handle) {
      if ($h !== $handle) return $tag;
      return '<script type="module" src="' . esc_url($src) . '"></script>';
    }, 10, 3);

    error_log("VITE: enqueued JS: " . ($uri . '/build/' . $jsRel));
  } else {
    error_log("VITE: JS entry not found in manifest (js/main.jsx)");
  }
});
