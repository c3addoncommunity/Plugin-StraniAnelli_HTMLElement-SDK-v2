"use strict";

{

    // callMap path/c3runtime/type.js
    globalThis.C3.Plugins.StraniAnelli_HTMLElement.Type = class StraniAnelli_HTMLElementType extends globalThis.ISDKObjectTypeBase {
        constructor() {
            super();
        }
        _onCreate() {
            /*this.runtime.assets.loadImageAsset(this.getImageInfo());*/
        }

        _loadTextures(renderer) {/*
			return renderer.loadTextureForImageInfo(this.getImageInfo(), {
				linearSampling: this._runtime.IsLinearSampling()
			});*/
        }

        _releaseTextures(renderer) {
            /*renderer.releaseTextureForImageInfo(this.getImageInfo());*/
        }
    };
}
