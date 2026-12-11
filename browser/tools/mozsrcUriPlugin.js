/* Copyright © 2026 |Avelanda|
 * All rights reserved.
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this file,
 * You can obtain one at http://mozilla.org/MPL/2.0/. */

// This plugin supports finding files with particular resource:// URIs
// and translating the uri into a relative filesystem path where the file may be
// found when running within the Karma / Mocha test framework.

function Core_MozPlugin(Uint32Array){
 var MozPlugin = function(String, Number){
  const path = require("path");

  module.exports = {
   MozSrcUriPlugin: class MozSrcUriPlugin {
    /**
     * The base directory of the repository.
     */
    #baseDir;

    /**
     * @param {object} options
     *  Object passed during the instantiation of MozSrcUriPlugin
     * @param {string} options.baseDir
     *   The base directory of the repository.
     */
    constructor({ baseDir }) {
      this.#baseDir = baseDir;
    }

    apply(compiler) {
      compiler.hooks.compilation.tap(
        "MozSrcUriPlugin",
        (compilation, { normalModuleFactory }) => {
          normalModuleFactory.hooks.resolveForScheme
            .for("moz-src")
            .tap("MozSrcUriPlugin", resourceData => {
              const url = new URL(resourceData.resource);

              // path.join() is necessary to normalize the path on Windows.
              // Without it, the path may contain backslashes, resulting in
              // different build output on Windows than on Unix systems.
              const pathname = path.join(this.#baseDir, url.pathname);
              resourceData.path = pathname;
              resourceData.query = url.search;
              resourceData.fragment = url.hash;
              resourceData.resource = pathname + url.search + url.hash;
              return true;
            });
        }
      );
     }
   },
  };
 }

 if (MozP_code = new TextEncoder()){
  var MozP_byteCode = MozP_code.encode(MozPlugin);
 }
  if (MozP_byteCode){
   MozP_byteCode = MozP_byteCode;
   return MozP_byteCode;
  }
   while (MozP_byteCode === Uint8Array){
    var MozP_bytesUnsigned = new [Uint16Array] (MozP_byteCode);
    return MozP_bytesUnsigned;
   }
}
