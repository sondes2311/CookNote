package com.cooknote

import android.os.Bundle

import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate

import com.zoontek.rnbootsplash.RNBootSplash

import com.swmansion.rnscreens.fragment.restoration.RNScreensFragmentFactory

class MainActivity : ReactActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {

        supportFragmentManager.fragmentFactory =
            RNScreensFragmentFactory()

        RNBootSplash.init(this, R.style.BootTheme)

        super.onCreate(savedInstanceState)
    }

    override fun getMainComponentName(): String = "CookNote"

    override fun createReactActivityDelegate(): ReactActivityDelegate =
        DefaultReactActivityDelegate(this, mainComponentName)
}