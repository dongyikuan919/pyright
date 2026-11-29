/// <reference path="typings/fourslash.d.ts" />

// @filename: pkg/__init__.py
////

// @filename: pkg/sub/__init__.py
//// from pkg.[|/*ownPackage*/sub|].engine import Engine
////
//// __all__ = ["Engine"]

// @filename: pkg/sub/engine.py
//// class Engine:
////     pass

// @filename: client.py
//// from pkg.[|/*clientPackage*/sub|] import Engine

{
    helper.openFile(helper.getMarkerByName('ownPackage').fileName);
    helper.openFile(helper.getMarkerByName('clientPackage').fileName);

    const references = helper.getRanges().map((range) => ({
        path: range.fileName,
        range: helper.convertPositionRange(range),
    }));

    helper.verifyFindAllReferences({ ownPackage: { references }, clientPackage: { references } });
}
